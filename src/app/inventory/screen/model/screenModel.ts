// ─── View Models ─────────────────────────────────────────────────────────────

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

// ─── Request Models ───────────────────────────────────────────────────────────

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

export interface UpdateScreen {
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

export interface DeleteScreen {
  id: number;
  updatedBy: number;

}

// ─── Search Filter ────────────────────────────────────────────────────────────

export interface ScreenSearchFilter {
  screenType?: string;
  status?: string;
  tenantId?: number;
  searchText?: string;
  placementType?: string;
}

// ─── Mappers ──────────────────────────────────────────────────────────────────

export function toPostScreen(screen: mvScreen): PostScreen {
  return {
    tenantId: 1,
    screenName: screen.screenName,
    screenType: screen.screenType,
    placementType: screen.placementType,
    basePrice: screen.basePrice,
    status: screen.status,
    createdBy: 1,
    screenInfo: {
      
      macAddress: screen.macAddress,
      resolution: screen.resolution,
      orientation: screen.orientation,
      screenSizeInch: screen.screenSizeInch,
      manufacturer: screen.manufacturer,
    },
  };
}

export function toUpdateScreen(screen: mvScreen): UpdateScreen {
  return {
    id: screen.id,
    screenName: screen.screenName,
    screenType: screen.screenType,
    placementType: screen.placementType,
    basePrice: screen.basePrice,
    status: screen.status,
    screenInfo: {
      resolution: screen.resolution,
      orientation: screen.orientation,
      screenSizeInch: screen.screenSizeInch,
      manufacturer: screen.manufacturer,
    },
  };
}