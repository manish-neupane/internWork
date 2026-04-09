import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { mvScreen } from '../../model/screenModel';

@Component({
  selector: 'screen-details',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DialogModule],
  templateUrl: './screen-details.component.html',
  styleUrl: './screen-details.component.css',
})
export class ScreenDetailsComponent implements OnChanges {

  @Input() show = false;
  @Input({ required: true }) screen!: mvScreen;

  @Output() close = new EventEmitter<void>();
  @Output() edit  = new EventEmitter<mvScreen>();

  // local flag — @Input cannot be two-way bound directly
  isVisible = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['show']) {
      this.isVisible = this.show;
    }
  }

  onClose(): void {
    this.isVisible = false;
    this.close.emit();
  }

  onEdit(): void {
    this.edit.emit(this.screen);
  }
}