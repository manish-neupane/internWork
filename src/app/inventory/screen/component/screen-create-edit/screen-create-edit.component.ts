import {
  Component, Input, Output, EventEmitter,
  OnChanges, SimpleChanges,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormGroup, Validators, FormBuilder } from "@angular/forms";
import { mvScreen, PostScreen, UpdateScreen } from "../../model/screenModel";
import { ScreenService } from "../../service/screen.service";
import { finalize, Subject, takeUntil } from "rxjs";

@Component({
  selector: "screen-edit-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./screen-create-edit.component.html",
  styleUrl: "./screen-create-edit.component.css",
})
export class ScreenCreateEditComponent implements OnChanges {

  // ─── Inputs & Outputs ────────────────────────────────────────────────────────

  @Input() screen!: mvScreen;

  @Output() saved  = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  // ─── State ───────────────────────────────────────────────────────────────────

  addEditForm!: FormGroup;
  isLoading    = false;
  errorMessage = "";

  // ─── Getters ─────────────────────────────────────────────────────────────────

  get isNewScreen(): boolean {
    return this.screen?.id === 0;
  }

  // ─── Constructor ─────────────────────────────────────────────────────────────

  constructor(private fb: FormBuilder, private screenService: ScreenService) {}

  // ─── Lifecycle ───────────────────────────────────────────────────────────────
  private destroy$ = new Subject<void>();


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['screen'] && this.screen?.id !== undefined) {
      this.errorMessage = '';
      this.buildForm();
    }

    
  }

 

  private buildForm(): void {
    this.addEditForm = this.fb.group({
      id:             [this.screen.id],
      tenantId:       [this.screen.tenantId],
      tenantName:     [this.screen.tenantName],
      screenName:     [this.screen.screenName,     Validators.required],
      screenType:     [this.screen.screenType,     Validators.required],
      placementType:  [this.screen.placementType,  Validators.required],
      basePrice:      [this.screen.basePrice,      [Validators.required, Validators.min(0)]],
      status:         [this.screen.status,         Validators.required],
      macAddress:     [this.screen.macAddress,     [Validators.required, Validators.pattern(/^([0-9A-Fa-f]{2}[:]){5}([0-9A-Fa-f]{2})$/)]],
      resolution:     [this.screen.resolution,     [Validators.required, Validators.pattern(/^\d{3,4}x\d{3,4}$/)]],
      orientation:    [this.screen.orientation,    Validators.required],
      screenSizeInch: [this.screen.screenSizeInch],
      manufacturer:   [this.screen.manufacturer],
    });
  }

  // ─── Events ──────────────────────────────────────────────────────────────────

  onSubmit(): void {
    if (this.addEditForm.invalid) return;

    this.isLoading    = true;
    this.errorMessage = '';

    if (this.isNewScreen) {
      const payload = { tenantId: 2, ...this.addEditForm.value } as PostScreen;
      this.screenService.addScreen(payload)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: () => { this.isLoading = false; this.saved.emit(); },
        error: () => { this.isLoading = false; this.errorMessage = "Failed to save screen"; },
      });
    } else {
      const payload = { ...this.addEditForm.value } as UpdateScreen;
      this.screenService.updateScreen(payload)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: () => { this.isLoading = false; this.saved.emit(); },
        error: () => { this.isLoading = false; this.errorMessage = "Failed to update screen"; },
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }


// --- Destroy lifeCycle ────────────────────────────────────────────────────────────────────
    ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}