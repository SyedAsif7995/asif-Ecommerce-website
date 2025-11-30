import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/api";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then(res => setProduct(res.data));
  }, []);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="page animate__animated animate__fadeInUp">
      <h1>{product.name}</h1>
      <img src={product.imageUrl || "https://via.placeholder.com/300"} width="300px" />
      <h2>₹{product.price}</h2>
      <p>{product.description}</p>

      <button className="btn" onClick={() => {
        let cart = JSON.parse(localStorage.getItem("cart") || "[]");
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Added to cart!");
      }}>
        Add To Cart
      </button>
    </div>
  );
}
