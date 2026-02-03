import { Gender } from "./gender";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  gender: Gender;
  sku: string;
  availableUnits: number;
  imageUrl: string;
}