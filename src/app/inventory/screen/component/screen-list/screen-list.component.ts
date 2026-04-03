import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { finalize, Subject, takeUntil } from "rxjs";

import { ScreenService } from "../../service/screen.service";
import { mvScreen, ScreenSearchFilter, toPostScreen, toUpdateScreen } from "../../model/screenModel";
import { ScreenCreateEditComponent } from "../screen-create-edit/screen-create-edit.component";
import { ScreenDetailsComponent } from "../screen-details/screen-details.component";
import { ApiResponse } from "../../../../shared/model/sharedModel";
import { gridConfig } from "../../../../shared/model/grid-config.model";
import { screenColumns } from "./screen-list-columns";
import { GridComponent } from "../../../../shared/component/grid/grid.component";
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';



@Component({
  selector: "screen-list",
  standalone: true,
  imports: [CommonModule, FormsModule, ScreenCreateEditComponent, ScreenDetailsComponent, ReactiveFormsModule, GridComponent],
  templateUrl: "./screen-list.component.html",
  styleUrl: "./screen-list.component.css",
})
export class ScreenComponent implements OnInit, OnDestroy {

  // ─── Grid Config ─────────────────────────

  screenConfig: gridConfig<mvScreen> = {
    columns: screenColumns,
    dataSource: {
      data: [],
    },
  };

  // ─── State ───────────────────────────────

  showForm = false;
  currentScreen = {} as mvScreen;
  isLoading = false;
  errorMessage = "";


  filterForm = new FormGroup({
  screenType: new FormControl(''),
  placementType: new FormControl(''),
  status: new FormControl(''),
  searchText: new FormControl('')
});
  // ─── Details Panel ────────────────────────

  private _showDetails = false;

  public get showDetails() {
    return this._showDetails;
  }

  public set showDetails(value) {
    this._showDetails = value;
  }

  // ─── Lifecycle ────────────────────────
  private destroy$ = new Subject<void>();

  constructor(private screenService: ScreenService) { }

  ngOnInit(): void {
    this.getScreens();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ─── Data ─────────────────────────────

  getScreens(): void {
    this.isLoading = true;

  const filter: ScreenSearchFilter = {
    screenType: this.filterForm.value.screenType || undefined,
    placementType: this.filterForm.value.placementType || undefined,
    status: this.filterForm.value.status || undefined,
    searchText: this.filterForm.value.searchText || undefined
  };
    this.screenService
      .getScreens(filter)

      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: ApiResponse<mvScreen[]>) => {
          if (response.success && response.data) {
            this.screenConfig.dataSource.data = response.data;
            this.screenConfig = { ...this.screenConfig };
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error(error);
          this.errorMessage = "Failed to load screens";
          this.isLoading = false;
        },
      });
  }

  // ─── Add / Edit / Cancel ──────────────

  addScreen(): void {
    this.currentScreen = {id:0} as mvScreen;
    this.showForm = true;
  }

  editScreen(screen: mvScreen): void {
    this.currentScreen = { ...screen };
    this.showForm = true;
  }

  cancelForm(): void {
    this.showForm = false;
    this.currentScreen = {} as mvScreen;
  }

  // ─── Details ──────────────────────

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

  // ─── Save ──────────────────────────────

  saveScreen(screen: mvScreen): void {
    this.isLoading = true;

    const request$ = screen.id === 0
      ? this.screenService.addScreen(toPostScreen(screen))
      : this.screenService.updateScreen(toUpdateScreen(screen));

    request$
      .pipe(takeUntil(this.destroy$), finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.getScreens();
          this.cancelForm();
        },
        error: () => {
          this.errorMessage = "Failed to save screen";
        },
      });
  }
  // ─── Delete ──────────────────────────────

  deleteScreen(id: number): void {
    if (confirm("Are you sure you want to delete this screen?")) {
      this.isLoading = true;

      this.screenService
        .deleteScreen({ id: id, updatedBy: 1 })
        .pipe(takeUntil(this.destroy$), finalize(() => (this.isLoading = false)))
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