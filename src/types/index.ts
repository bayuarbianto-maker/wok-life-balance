export interface Brand {
  label: string;
  shortDescription: string;
  description: string;
  logoUrl: string;
  backgroundUrl: string;
  isNew: boolean;
  regionId: string;
}

export interface OpenHours {
  fri: string;
  mon: string;
  sat: string;
  sun: string;
  thu: string;
  tue: string;
  wed: string;
  display: string;
  open: boolean;
}

export interface Location {
  type: string;
  coordinates: [number, number];
}

export interface Outlet {
  openHours: OpenHours;
  id: string;
  label: string;
  outletCode: string;
  address: string;
  location: Location;
  isOpen: boolean;
  city: string;
  province: string;
  closedDays: string[];
  validUntil: string;
}
