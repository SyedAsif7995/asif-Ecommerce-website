import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="card animate__animated animate__zoomIn">
        <img 
          src={product.imageUrl || "https://via.placeholder.com/200"} 
          width="100%" 
          style={{ borderRadius: "12px" }} 
        />
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
      </div>
    </Link>
  );
}
