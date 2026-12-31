import { useEffect, useState } from "react";
import type { Product } from "../models/Product";

function ProductList() {

    // State to store products
    const [products, setProducts] = useState<Product[]>([]);

    // State to manage loading
    const [loading, setLoading] = useState(true);

    // State to manage errors
    const [error, setError] = useState("");

    // useEffect executes after component renders
    useEffect(() => {
        // Function to fetch products
        async function fetchProducts() {
            try {
                // Fetch data from JSON file
                const response = await fetch("/products.json");
                // Check response
                if (!response.ok) {
                    throw new Error("Unable to fetch products");
                }
                // Convert JSON response into JavaScript data
                const data: Product[] = await response.json();
                // Store products in state
                setProducts(data);
            }
            catch (err) {

                setError(err instanceof Error? err.message: "Something went wrong");
            }
            finally {
                // Stop loading
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    // Display loading message
    if (loading) {
        return <h2>Loading Products...</h2>;
    }

    // Display error message
    if (error) {
        return <h2>{error}</h2>;
    }

    // Display products
    return (
        <div>
            <h2>Product Catalog</h2>
            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.name}</h3>
                    <p>Product ID: {product.id}</p>
                    <p>Price: ₹{product.price}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default ProductList;