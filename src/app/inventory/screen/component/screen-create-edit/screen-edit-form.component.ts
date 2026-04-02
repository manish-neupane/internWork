import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { mvScreen } from '../../model/screenModel';


@Component({
  selector: 'screen-edit-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './screen-edit-form.component.html',
  styleUrl: './screen-edit-form.component.css',
})
export class ScreenFormComponent {

  // ─── Inputs & Outputs ────────────────────────────────────────────────────────

  @Input() screen?: mvScreen;

  @Output() save   = new EventEmitter<mvScreen>();
  @Output() cancel = new EventEmitter<void>();

  // ─── Getters ─────────────────────────────────────────────────────────────────

  get isNewScreen(): boolean {
    return this.screen?.id === 0;
  }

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

