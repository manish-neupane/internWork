import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormGroup,FormControl, Validators } from '@angular/forms';

import { mvScreen } from '../../model/screenModel';


@Component({
  selector: 'screen-edit-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './screen-create-edit.component.html',
  styleUrl: './screen-create-edit.component.css',
})
export class ScreenCreateEditComponent implements OnInit,OnChanges {

  // ─── Inputs & Outputs ────────────────────────────────────────────────────────

  @Input() screen?: mvScreen;

  @Output() save   = new EventEmitter<mvScreen>();
  @Output() cancel = new EventEmitter<void>();



  // ─── Getters ─────────────────────────────────────────────────────────────────

  get isNewScreen(): boolean {
    return this.screen?.id === 0;
  }
  
  
  // ─── Lifecycle Hooks ─────────────────────────────────────────────────────────
  
  ngOnInit(): void {}

  ngOnChanges(): void {
    if (this.screen) {
      this.addEditForm.patchValue({
        id: this.screen.id,
        tenantId: this.screen.tenantId,
        tenantName: this.screen.tenantName,
        screenName: this.screen.screenName,
        screenType: this.screen.screenType,
        placementType: this.screen.placementType,
        basePrice: this.screen.basePrice,
        status: this.screen.status,
        macAddress: this.screen.macAddress,
        resolution: this.screen.resolution,
        orientation: this.screen.orientation,
        screenSizeInch: this.screen.screenSizeInch,
        manufacturer: this.screen.manufacturer,

      });

    }}

  // ─── Events ──────────────────────────────────────────────────────────────────
onSubmit(): void {
  console.log('Form errors:', this.addEditForm.errors);
  Object.keys(this.addEditForm.controls).forEach(key => {
    const control = this.addEditForm.get(key);
    if (control?.invalid) {
      console.log('Invalid field:', key, control.errors);
    }
  });

  if (this.addEditForm.invalid) return;
  this.save.emit(this.addEditForm.value as mvScreen);
}

  onCancel(): void {
    this.cancel.emit();
  }

  addEditForm = new FormGroup({
  id: new FormControl(),
  tenantId: new FormControl(),
  tenantName: new FormControl(''),
  screenName: new FormControl('',Validators.required),
  screenType: new FormControl('',Validators.required),
  placementType: new FormControl('',Validators.required),
  basePrice: new FormControl(0,[Validators.required, Validators.min(0)]),
  status: new FormControl('',Validators.required),
  macAddress: new FormControl('',[Validators.pattern(/^([0-9A-Fa-f]{2}[:]){5}([0-9A-Fa-f]{2})$/),Validators.required]),
  resolution: new FormControl('',[Validators.required, Validators.pattern(/^\d{3,4}x\d{3,4}$/)]),
  orientation: new FormControl('',Validators.required),
  screenSizeInch: new FormControl(),
  manufacturer: new FormControl(''),
});
}

