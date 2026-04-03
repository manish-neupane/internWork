import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

import { gridConfig } from '../../model/grid-config.model';

@Component({
  selector: 'table-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css',
})
export class GridComponent<T extends { id: number }> implements OnChanges {

  // Inputs & Outputs
  @Input() config!: gridConfig<T>;

  @Output() rowEdit   = new EventEmitter<T>();
  @Output() rowDelete = new EventEmitter<number>();
  @Output() rowView   = new EventEmitter<T>();

  // State
  protected columns: string[] = [];

  // Lifecycle
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config'] && this.config) {
      this.columns = this.config.columns.map(c => c.name);
    }
  }

  // Helpers
  getValue(row: T, columnName: string): any {
    return row[columnName as keyof T];
  }

  // Events
  onEdit(row: T): void {
    this.rowEdit.emit(row);
  }

  onView(row: T): void {
    this.rowView.emit(row);
  }

  onDelete(row: T): void {
    this.rowDelete.emit(row.id);
  }
}