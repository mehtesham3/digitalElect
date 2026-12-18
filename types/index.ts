export type ProductCategory = 'systems' | 'peripherals' | 'consumables';

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  /** Price in INR. 0 means "Call for price". */
  price: number;
  inStock: boolean;
  imageUrl: string;
  createdAt: number;
}

export type ServiceClassification = 'repair' | 'installation' | 'upgrade';

export interface Service {
  id: string;
  name: string;
  classification: ServiceClassification;
  description: string;
  createdAt: number;
}
