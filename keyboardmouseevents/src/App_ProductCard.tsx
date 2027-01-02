import { useState } from "react";

function ProductCard() {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{padding: "20px", border: "1px solid gray", backgroundColor: isHovered ? "lightyellow" : "white"}}>
            <h3>Laptop</h3>
            <p>Price: ₹55000</p>
            <button>Add to Cart</button>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Product List</h1>
            <ProductCard />
        </div>
    );
}

export default App;