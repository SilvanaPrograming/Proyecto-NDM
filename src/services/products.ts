import axios from "axios";
import type { Product } from "../interfaces/product";
import { Gender } from "../interfaces/gender";
import { config } from "../config";

export class ProductService {
  async getProducts(): Promise<Product[]> {
    const response = await axios.get(`${config.apiBaseUrl}/products`);
    const data = response.data; 
    return data.map((product: any) => ({
      id: product.id,
      name: product.nombre,
      description: '',
      price: product.precio,
      category: product.tipo,
      availableUnits: product.cantidad,
      gender: Gender.UNISEX,
      sku: product.id,
      imageUrl: product.imagen,
    }));
  }
}