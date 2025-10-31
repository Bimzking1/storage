export interface Temperature {
  createdAt: string
  room_id: string
  temperature: number
  id: string
}

export interface InventoryItem {
  sku: string;
  name: string;
  batch: string;
  expiry: string;
  qty: number;
  location: string;
}

export interface LocationItem {
  id: string;
  label: string;
}
