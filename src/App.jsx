import React, { useState } from "react";


function BillingDetails({ product }) {
if (!product) return null; 

const { name, quantity, unitPrice } = product;
const total = quantity * unitPrice;

return (
<div style={{ border: "3px solid #f890ea", padding: "10px", marginTop: "30px" }}>
<h2>Billing Details</h2>
<p><strong>Product Name:</strong> {name}</p>
<p><strong>Quantity:</strong> {quantity}</p>
<p><strong>Unit Price:</strong> {unitPrice}</p>
<p><strong>Total Price:</strong> {total}</p>
</div>
);
}


function ProductDetails({ onCalculate, onReset }) {
const [name, setName] = useState("");
const [quantity, setQuantity] = useState("");
const [unitPrice, setUnitPrice] = useState("");

const handleCalculate = () => {
if (name && quantity && unitPrice) {
onCalculate({
name,
quantity: Number(quantity),
unitPrice: Number(unitPrice),
});
}
};

const handleReset = () => {
setName("");
setQuantity("");
setUnitPrice("");
onReset();
};

return (
<div style={{ border: "5px solid #f371b2", padding: "10px" }}>
<h2>Product Details</h2>
<div>
<label>Product Name: </label>
<input
type="text"
value={name}
onChange={(e) => setName(e.target.value)}
/>
</div>
<div>
<label>Quantity: </label>
<input
type="number"
value={quantity}
onChange={(e) => setQuantity(e.target.value)}
/>
</div>
<div>
<label>Unit Price: </label>
<input
type="number"
value={unitPrice}
onChange={(e) => setUnitPrice(e.target.value)}
/>
</div>
<button onClick={handleCalculate}>Calculate</button>
<button onClick={handleReset} style={{ marginLeft: "10px" }}>
Reset
</button>
</div>
);
}


export default function App() {
const [product, setProduct] = useState(null);

const handleCalculate = (data) => {
setProduct(data);
};

const handleReset = () => {
setProduct(null);
};

return (
<div style={{ padding: "30px" }}>
<h2>Price Checker</h2>
<ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
<BillingDetails product={product} />
</div>
);
}
