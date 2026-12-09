export interface Site {
  id: number;
  customerId: number;
  name: string;
  addressLine: string;
  city: string;
  postcode: string;
  siteManager: string | null;
  active: boolean;
}

export interface Asset {
  id: number;
  siteId: number;
  assetTag: string;
  category: string;
  manufacturer: string | null;
  model: string | null;
  serialNumber: string | null;
  status: string;
}

export interface Technician {
  id: number;
  fullName: string;
  email: string;
  crewId: number | null;
  homeRegion: string;
  active: boolean;
}

export interface CostCenter {
  code: string;
  name: string;
  ownerEmail: string;
}
