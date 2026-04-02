// grid.component.ts
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gridConfig, gridColumn } from '../../model/grid-config.model';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grid.component.html',
})
export class GridComponent<T> implements OnChanges {
  @Input() config!: gridConfig<T>;
  @Output() rowEdit = new EventEmitter<T>();
  @Output() rowDelete = new EventEmitter<any>();
  @Output() pageChange = new EventEmitter<number>();

  protected columns: string[] = [];
  protected totalRows: number = 0;
  protected currentPage: number = 1;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config']) {
      this.columns = this.config.columns.map(c => c.name);
      this.totalRows = this.config.dataSource.totalRows;
    }
  }

  getValue(row: T, columnName: string): any {
    return (row as any)[columnName];
  }

  get totalPages(): number {
    return Math.ceil(this.totalRows / this.config.options.pageSize);
  }

  get showingFrom(): number {
    return (this.currentPage - 1) * this.config.options.pageSize + 1;
  }

  get showingTo(): number {
    return Math.min(this.currentPage * this.config.options.pageSize, this.totalRows);
  }

  changePage(page: number): void {
    this.currentPage = page;
    const offset = (page - 1) * this.config.options.pageSize;
    this.pageChange.emit(offset);
  }

  onEdit(row: T): void {
    this.rowEdit.emit(row);
  }

  onDelete(row: T): void {
    this.rowDelete.emit((row as any)['id']);
  }
}