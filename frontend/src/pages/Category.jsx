import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../api/api";

export default function Category() {
  const { category } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    getProducts().then((res) => {
      const filtered = res.data.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
      setItems(filtered);
    });
  }, [category]);

  // Add to Cart Function
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontWeight: "bold", marginBottom: "20px" }}>
        {category.toUpperCase()} COLLECTION
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              textAlign: "center",
            }}
          >
            <img
              src={item.imageUrl}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h3 style={{ marginTop: "10px" }}>{item.name}</h3>
            <p style={{ fontWeight: "bold", fontSize: "18px" }}>₹{item.price}</p>

            <button
              onClick={() => addToCart(item)}
              style={{
                background: "#FF9900",
                border: "none",
                width: "100%",
                padding: "10px",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <h3 style={{ marginTop: "20px", opacity: 0.5 }}>No products available</h3>
      )}
    </div>
  );
}
