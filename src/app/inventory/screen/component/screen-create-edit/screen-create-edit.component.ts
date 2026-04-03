import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { mvScreen } from '../../model/screenModel';


@Component({
  selector: 'screen-edit-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './screen-create-edit.component.html',
  styleUrl: './screen-create-edit.component.css',
})
export class ScreenCreateEditComponent implements OnInit {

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


  // ─── Events ──────────────────────────────────────────────────────────────────

  onSubmit(): void {
    if (this.screen) {
      this.save.emit(this.screen);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}

