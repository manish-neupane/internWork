import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, CurrencyPipe, LowerCasePipe } from '@angular/common';

import { mvScreen } from '../../model/screenModel';


@Component({
  selector: 'screen-details',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, LowerCasePipe],
  templateUrl: './screen-details.component.html',
  styleUrl: './screen-details.component.css',
})
export class ScreenDetailsComponent {

  // ─── Inputs & Outputs ────────────────────────────────────────────────────────

  @Input() show = false;
  @Input() screen = {} as mvScreen;

  @Output() close = new EventEmitter<void>();
  @Output() edit  = new EventEmitter<mvScreen>();

  // ─── Events ──────────────────────────────────────────────────────────────────

  onClose(): void {
    this.close.emit();
  }

  onEdit(): void {
    if (this.screen) {
      this.edit.emit(this.screen);
    }
  }
}