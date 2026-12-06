import React from "react";

export default function ProductCard({ name, price, unit = "kg", inStock }) {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>
        ₹{price} / {unit}
      </p>
      <span>{inStock ? "In stock" : "Out of stock"}</span>
    </div>
  );
}
