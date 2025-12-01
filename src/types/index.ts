export enum ProductCategory {
  GLASSWARE = 'Glassware',
  CHEMICALS = 'Chemicals',
  INSTRUMENTS = 'Instruments',
  PLASTICWARE = 'Plasticware',
  SAFETY = 'Safety Gear'
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  brand: string;
  sku: string;
  price: number;
  description: string;
  image_url: string;
  in_stock: boolean;
  created_at?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image_url: string;
}

export interface Location {
  id: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  coordinates: { lat: number; lng: number };
}