// src/app/shared/model/grid-config.model.ts

export interface gridColumn {
  name: string;        // property key on your model e.g. 'screenName'
  columnName: string;  // display label e.g. 'Screen Name'
  type: string;        // 'text' | 'number' | 'date'
}

export interface gridDataSource<T> {
  data: T[];
  totalRows: number;
}

export interface gridOptions {
  offset: number;
  pageSize: number;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export interface gridConfig<T> {
  columns: gridColumn[];
  dataSource: gridDataSource<T>;
  options: gridOptions;
}