export interface mvScreen {
  id: number;
  tenantId: number;
  tenantName: string;
  screenName: string;
  screenType: string;
  placementType: string;
  basePrice: number;
  status: string;
  macAddress: string;
  resolution: string;
  orientation: string;
  screenSizeInch?: number;
  manufacturer?: string;
}

// MvScreenSearchFilter
export interface ScreenSearchFilter {
  screenType?: string;
  status?: string;
  tenantId?: number;
  searchText?: string;
}

// MvPostScreen
export interface PostScreen {
  tenantId: number;
  screenName: string;
  screenType: string;
  placementType: string;
  basePrice: number;
  status: string;
  createdBy?: number;
  screenInfo: {
    macAddress: string;
    resolution: string;
    orientation: string;
    screenSizeInch?: number;
    manufacturer?: string;
  };
}

//  MvPutScreen
export interface PutScreen {
  id: number;
  screenName: string;
  screenType: string;
  placementType: string;
  basePrice: number;
  status: string;
  screenInfo: {
    resolution: string;
    orientation: string;
    screenSizeInch?: number;
    manufacturer?: string;
  };
}

//  MvDeleteScreen
export interface DeleteScreen {
  id: number;
  updatedBy: number;
}

// ApiResponse<T>
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
