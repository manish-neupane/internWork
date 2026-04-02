import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ScreenService } from "../../service/screen.service";
import { mvScreen } from "../../model/screenModel";
import { finalize, Subject, takeUntil } from "rxjs";
import { ScreenFormComponent } from "../screen-edit-form/screen-edit-form.component";
import { ScreenDetailsComponent } from "../screen-details/screen-details.component";
import { ApiResponse } from "../../../../shared/model/sharedModel";
import { gridConfig } from "../../../../shared/model/grid-config.model";
import { screenColumns } from "./screen-list-columns";
import { GridComponent } from "../../../../shared/component/grid/grid.component";


@Component({
  selector: "screen-list",
  standalone: true,
  imports: [CommonModule, FormsModule, ScreenFormComponent,ScreenDetailsComponent,GridComponent],
  templateUrl: "./screen-list.component.html",
  styleUrl: "./screen-list.component.css",

})
export class ScreenComponent implements OnInit, OnDestroy {
  screenConfig = {} as gridConfig<mvScreen> ;
  // screens: mvScreen[] = [];
  showForm = false;
  currentScreen = {} as mvScreen;
  isLoading = false;
  errorMessage = "";




  
  // var for my detials func
  private _showDetails = false;
  public get showDetails() {
    return this._showDetails;
  }
  public set showDetails(value) {
    this._showDetails = value;
  }
  // selectedScreen = {} as mvScreen ;
  
  // our cleanup signal
  private destroy$ = new Subject<void>();

  constructor(private screenService: ScreenService) {}

  ngOnInit(): void {
    this.getScreens();
  }

  // run when component is destroyed
  ngOnDestroy(): void {
    this.destroy$.next();    // stop signal to all subscriptions
    this.destroy$.complete(); // Clean up the signal
  }

  // fetch Screens - with loading and error handling
  getScreens(): void {
    this.isLoading = true;

    this.screenService.getScreens({})
      .pipe(
        takeUntil(this.destroy$)  //cancel if component dies
      )
      .subscribe({
        
        next: (response: ApiResponse<mvScreen[]>) => {
  if (response.success && response.data) {
    this.screenConfig.dataSource.data = response.data;
    this.screenConfig.dataSource.totalRows = response.data.length;
    this.screenConfig = { ...this.screenConfig }; // trigger ngOnChanges
  }
      this.isLoading = false;
}
         ,
        error: (error) => {
          console.error(error);
          this.errorMessage = "Failed to load screens";
          this.isLoading = false;
        },
      });
  }

  // Add Screen - initializes form with default values for new screen
  addScreen(): void {
    this.currentScreen = {} as mvScreen; // Set default values for a new screen
    this.showForm = true;
  }

  //view details


  viewDetails(screen: mvScreen): void {
    this.currentScreen = { ...screen };
    this.showDetails = true;
  }
     closeDetails(): void {
    this.showDetails = false;
    this.currentScreen = {} as mvScreen;
  }

    editFromDetails(screen: mvScreen): void {
    this.closeDetails();
    this.editScreen(screen);
  }
  // Edit Screen - populates form with selected screen data for editing
  editScreen(screen: mvScreen): void { 
    this.currentScreen = { ...screen };
    this.showForm = true;
  }

  cancelForm(): void {
    this.showForm = false;
    this.currentScreen = {} as mvScreen;
  }

  
  // Save Screen - handles both add and edit based on currentScreen.id
  saveScreen(screen: mvScreen): void { 
    this.isLoading = true;

    if (screen.id === 0) {
      const postData = {
        tenantId: 1, 
        screenName: screen.screenName,
        screenType: screen.screenType,
        placementType: screen.placementType,
        basePrice: screen.basePrice,
        status: screen.status,
        createdBy: 1,
        screenInfo: {
          macAddress: screen.macAddress,
          resolution: screen.resolution,
          orientation: screen.orientation,
          screenSizeInch: screen.screenSizeInch,
          manufacturer: screen.manufacturer,
        },
      };

      this.screenService.addScreen(postData)
        .pipe(
          takeUntil(this.destroy$),  
          finalize(() => (this.isLoading = false))
        )
        .subscribe({
          next: () => {
            this.getScreens();
            this.cancelForm();
          },
          error: () => {
            this.errorMessage = "Failed to save screen";
          },
        });
    } else {
      const updateData = {
        id: screen.id,
        screenName: screen.screenName,
        screenType: screen.screenType,
        placementType: screen.placementType,
        basePrice: screen.basePrice,
        status: screen.status,
        screenInfo: {
          resolution: screen.resolution,
          orientation: screen.orientation,
          screenSizeInch: screen.screenSizeInch,
          manufacturer: screen.manufacturer,
        },
      };

      this.screenService.updateScreen(updateData)
        .pipe(
          takeUntil(this.destroy$),  
          finalize(() => (this.isLoading = false))
        )
        .subscribe({
          next: () => {
            this.getScreens();
            this.cancelForm();
          },
          error: () => {
            this.errorMessage = "Failed to update screen";
          },
        });
    }
  }

  // Delete Screen - with confirmation and error handling
  deleteScreen(id: number): void {
    if (confirm("Are you sure you want to delete this screen?")) {
      this.isLoading = true;

      this.screenService
        .deleteScreen({ id: id, updatedBy: 1 })
        .pipe(
          takeUntil(this.destroy$),  
          finalize(() => (this.isLoading = false))
        )
        .subscribe({
          next: () => {
            this.getScreens();
          },
          error: () => {
            this.errorMessage = "Failed to delete screen";
          },
        });
    }
  }
}

