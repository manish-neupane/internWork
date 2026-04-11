import { Component, Input, Output, EventEmitter, OnInit, OnChanges, OnDestroy, SimpleChanges, Injector } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Subject, takeUntil, finalize } from "rxjs";

import { sharedImports } from "../../../../shared/primeng.import";
import { mvScreen, PostScreen, UpdateScreen } from "../../model/screenModel";
import { ApiResponse } from "../../../../shared/model/sharedModel";
import { ScreenService } from "../../service/screen.service";
import * as ScreenOptions from "./screen-create-edit.options";
import { AppComponent } from "../../../../app.component";

@Component({
  selector: "screen-create-edit",
  standalone: true,
  imports: [...sharedImports],
  templateUrl: "./screen-create-edit.component.html",
  styleUrl: "./screen-create-edit.component.css",
})
export class ScreenCreateEditComponent extends AppComponent implements OnInit, OnChanges, OnDestroy {

  @Input() screen!: mvScreen;
  @Output() afterFormClosed = new EventEmitter<mvScreen | null>();

  formGroup!: FormGroup;
  isOpen       = false;
  isLoading    = false;
  errorMessage = "";

  screenTypeOptions    = ScreenOptions.screenTypeOptions;
  placementTypeOptions = ScreenOptions.placementTypeOptions;
  statusOptions        = ScreenOptions.statusOptions;
  orientationOptions   = ScreenOptions.orientationOptions;

  private _unSubscribeAll$ = new Subject<void>();
  screenService: any;


  get isNewScreen(): boolean {
    return this.screen?.id === 0;
  }



  constructor( 
     screenService: ScreenService,
     injector: Injector,
    private fb: FormBuilder,
  ) {
    super(injector);
  }


  ngOnInit(): void {
    this.initForm();
  }

   
  
    
    private initForm(): void {
    this.formGroup = this.fb.group({
      id:            [this.screen.id],
      tenantId:      [this.screen.tenantId],
      tenantName:    [this.screen.tenantName],
      screenName:    [this.screen.screenName,    Validators.required],
      screenType:    [this.screen.screenType,    Validators.required],
      placementType: [this.screen.placementType, Validators.required],
      status:        [this.screen.status,        Validators.required],
      orientation:   [this.screen.orientation,   Validators.required],
      basePrice:     [this.screen.basePrice,     [Validators.required, Validators.min(0)]],
      macAddress:    [this.screen.macAddress,    [Validators.required, Validators.pattern(/^([0-9A-Fa-f]{2}[:]){5}([0-9A-Fa-f]{2})$/)]],
      resolution:    [this.screen.resolution,    [Validators.required, Validators.pattern(/^\d{3,4}x\d{3,4}$/)]],
      screenSizeInch:[this.screen.screenSizeInch],
      manufacturer:  [this.screen.manufacturer],
    });
  }



  ngOnChanges(changes: SimpleChanges): void {
    if (changes["screen"] && this.formGroup) {
      this.errorMessage = "";
      this.formGroup.reset(this.screen);
    }
  }

  public open(): void {
    this.isOpen = true;
  }

  protected close(): void {
    this.isOpen = false;
  }

  
  
  
  
  protected onSubmit(): void {
    if (this.formGroup.invalid) return;
    this.isLoading = true;
    this.errorMessage = "";
    this.isNewScreen ? this.createScreen() : this.updateScreen();
  }

 
 
 
 
  private createScreen(): void {
    const payload = { tenantId: 2, ...this.formGroup.value } as PostScreen;
    this.screenService.addScreen(payload)
      .pipe(takeUntil(this._unSubscribeAll$), finalize(() => this.isLoading = false))
      .subscribe({
        next: (response: ApiResponse<mvScreen[]>) => {
          this.showMessage("success", "Success", "Screen created!");
          this.afterFormClosed.emit(response.data[0]);
          this.close();
        },
        error: (err: any) => {
          this.handleError(err);
          this.afterFormClosed.emit(null);
        }
      });
  }
 


  
  private updateScreen(): void {
    const payload = { ...this.formGroup.value } as UpdateScreen;
    this.screenService.updateScreen(payload)
      .pipe(takeUntil(this._unSubscribeAll$), finalize(() => this.isLoading = false))
      .subscribe({
        next: (response: ApiResponse<mvScreen[]>) => {
          this.showMessage("success", "Success", "Screen updated!");
          this.afterFormClosed.emit(response.data[0]);
          this.close();
        },
        error: (err: any) => {
          this.handleError(err);
          this.afterFormClosed.emit(null);
        }
      });
  }




  private handleError(err: any): void {
    this.isLoading = false;
    const msg = err?.error?.message ?? "Action failed";
    this.showMessage("error", "Error", msg);
    this.errorMessage = msg;
  }


  ngOnDestroy(): void {
    this._unSubscribeAll$.next();
    this._unSubscribeAll$.complete();
  }
}

