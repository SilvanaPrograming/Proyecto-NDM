import axios from "axios";
import type { Product } from "../interfaces/product";

export class ProductService {
  async getProducts(): Promise<Product[]> {
    const response = await axios.get<Product[]>("https://api.example.com/products");
    return response.data; 
  }
}