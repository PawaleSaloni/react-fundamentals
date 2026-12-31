
import type { Product } from "../models/Product";

async function getProducts(): Promise<Product[]> {

    const response = await fetch(
        "https://localhost:7001/api/products"
    );
    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }
    const data: Product[] = await response.json();
    return data;
}

export default getProducts;
