export interface gridColumn {
  name:       string;   // property key on T, e.g. "screenName"
  columnName: string;   // display label,    e.g. "Screen Name"
  type:       string;   // "text" | "number" | "date" etc.
  sortable?:  boolean;  // opt-in per column — defaults to true if omitted
  filterable?: boolean; // drives globalFilterFields
}

export interface gridDataSource<T> {
  data: T[];
}

export interface gridConfig<T> {
  columns:      gridColumn[];
  dataSource:   gridDataSource<T>;
  rows?:        number;  // page size, defaults to 10
}