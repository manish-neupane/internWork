import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScreenDetailsComponent } from '../../../inventory/screen/component/screen-details/screen-details.component';

import { gridConfig } from '../../model/grid-config.model';


@Component({
  selector: 'table-grid',
  standalone: true,
  imports: [CommonModule,ScreenDetailsComponent],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css',
})
export class GridComponent<T> implements OnChanges {

  // ─── Inputs & Outputs ────────────────────────────────────────────────────────

  @Input() config!: gridConfig<T>;

  @Output() rowEdit   = new EventEmitter<T>();
  @Output() rowDelete = new EventEmitter<any>();
  @Output() rowView = new EventEmitter<T>();

  // ─── State ──────────────────────────────────────────────────────────────────

  protected columns: string[] = [];

  // ─── Lifecycle ──────────────────────────────────────────────────────────────

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config'] && this.config) {
      this.columns = this.config.columns.map(c => c.name);
    }
  }

  // ─── Helpers ────────────────────────────────────────────────────────────────

//bad practice to use any, but for generic component we can not define type of row, so we can not avoid this
//   getValue(row: T, columnName: string): any {
//     return (row as any)[columnName];  //same as row.screenName
//   }

// i implemented this method to avoid using any, and ensure type safety
getValue(row: T, columnName: string & keyof T): T[keyof T] {
  return row[columnName];
}

  // ─── Events ──────────────────────────────────────────────────────────────────

  onEdit(row: T): void {
    this.rowEdit.emit(row);
  }

  onView(row: T): void {
  this.rowView.emit(row);
}

  onDelete(row: T): void {
    this.rowDelete.emit((row as any)['id']);
  }
}