import { Component, EventEmitter, Input, Output, viewChild, ViewContainerRef } from '@angular/core';
import { mvScreen } from '../../model/screenModel';
import { CommonModule, CurrencyPipe, LowerCasePipe } from '@angular/common';
// import { ɵEmptyOutletComponent } from "@angular/router";


@Component({
  selector: 'screen-details',
  standalone: true,
  imports: [CurrencyPipe, LowerCasePipe, CommonModule, ],
  templateUrl: './screen-details.component.html',
  styleUrl: './screen-details.component.css'
})
export class ScreenDetailsComponent {
  // @viewChild('host', { read: ViewContainerRef, static: true }) 
  // host!: ViewContainerRef;

  // host.vhg
 @Input() show = false;
  @Input() screen = {} as mvScreen;
  @Output() close = new EventEmitter<void>();
  @Output() edit = new EventEmitter<mvScreen>();

  onClose(): void {
    this.close.emit();
  }

  onEdit(): void {
    if (this.screen) {
      this.edit.emit(this.screen);
    }
  }
}
