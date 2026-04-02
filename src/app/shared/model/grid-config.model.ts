export interface gridColumn {
  name: string;
  columnName: string;
  type: string;
}

export interface gridDataSource<T> {
  data: T[];
}

export interface gridConfig<T> {
  columns: gridColumn[];
  dataSource: gridDataSource<T>;
}