import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { finalize, Subject, takeUntil } from "rxjs";
import { ScreenService } from "../../service/screen.service";
import { DialogModule } from "primeng/dialog";
import { mvScreen, ScreenSearchFilter, toPostScreen, toUpdateScreen } from "../../model/screenModel";
import { ScreenCreateEditComponent } from "../screen-create-edit/screen-create-edit.component";
import { ScreenDetailsComponent } from "../screen-details/screen-details.component";
import { ApiResponse } from "../../../../shared/model/sharedModel";
import { gridConfig } from "../../../../shared/model/grid-config.model";
import { screenColumns } from "./screen-list-columns";
import { GridComponent } from "../../../../shared/component/grid/grid.component";
import { ReactiveFormsModule } from "@angular/forms";
import { ButtonModule } from "primeng/button";

@Component({
  selector: "screen-list",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ScreenCreateEditComponent,
    ScreenDetailsComponent,
    ReactiveFormsModule,
    GridComponent,
    DialogModule,
    ButtonModule,
  ],
  templateUrl: "./screen-list.component.html",
  styleUrl: "./screen-list.component.css",
})
export class ScreenComponent implements OnInit, OnDestroy {

  // ─── Grid Config ─────────────────────────────────────────────────────────────

  screenConfig: gridConfig<mvScreen> = {
    columns: screenColumns,
    dataSource: { data: [] },
  };

  // ─── State ───────────────────────────────────────────────────────────────────

  showForm      = false;
  currentScreen = { id: 0 } as mvScreen; // id: 0 so ngOnChanges guard passes
  isLoading     = false;
  errorMessage  = "";
  filter        = {} as ScreenSearchFilter;

  // ─── Details Panel ───────────────────────────────────────────────────────────

  showDetails = false;

  // ─── Lifecycle ───────────────────────────────────────────────────────────────

  private destroy$ = new Subject<void>();

  constructor(private screenService: ScreenService) {}

  ngOnInit(): void {
    this.getScreens();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ─── Data ────────────────────────────────────────────────────────────────────

  getScreens(): void {
    this.isLoading   = true;
    this.errorMessage = "";

    this.screenService
      .getScreens(this.filter)
      .pipe(takeUntil(this.destroy$), finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (response: ApiResponse<mvScreen[]>) => {
          if (response.success && response.data) {
            this.screenConfig.dataSource.data = response.data;
            this.screenConfig = { ...this.screenConfig };
          }
        },
        error: (error) => {
          console.error(error);
          this.errorMessage = "Failed to load screens";
        },
      });
  }

  // ─── Add / Edit / Cancel ─────────────────────────────────────────────────────

  addScreen(): void {
    this.currentScreen = { id: 0 } as mvScreen; // id: 0 triggers isNewScreen correctly
    this.showForm = true;
  }

  editScreen(screen: mvScreen): void {
    this.currentScreen = { ...screen };
    this.showForm = true;
  }

  cancelForm(): void {
    this.showForm = false;
  }

  onSaved(): void {
    this.showForm = false;
    this.getScreens();
  }

  get isNewScreen(): boolean {
    return this.currentScreen?.id === 0;
  }

  // ─── Details ─────────────────────────────────────────────────────────────────

  viewDetails(screen: mvScreen): void {
    this.currentScreen = { ...screen };
    this.showDetails   = true;
  }

  closeDetails(): void {
    this.showDetails  = false;
    this.currentScreen = { id: 0 } as mvScreen;
  }

  editFromDetails(screen: mvScreen): void {
    this.closeDetails();
    this.editScreen(screen);
  }

  // ─── Delete ──────────────────────────────────────────────────────────────────

  deleteScreen(id: number): void {
    if (confirm("Are you sure you want to delete this screen?")) {
      this.isLoading = true;

      this.screenService
        .deleteScreen({ id: id, updatedBy: 1 })
        .pipe(takeUntil(this.destroy$), finalize(() => (this.isLoading = false)))
        .subscribe({
          next: () => this.getScreens(),
          error: () => (this.errorMessage = "Failed to delete screen"),
        });
    }
  }
}