export interface Product {
  id?: number;
  name: string;
  sku: string;
  price: number;
  stockQuantity: number;
  categoryId: number;
  categoryName?: string;
  isActive: boolean;
}
