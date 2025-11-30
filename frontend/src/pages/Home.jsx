import "animate.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data));
  }, []);

  return (
    <div style={{ background: "#E3E6E6", minHeight: "100vh" }}>
      
      {/* HERO BANNER */}
      <div style={{ width: "100%", overflow: "hidden" }}>
        <img
          src="https://m.media-amazon.com/images/I/71qid7QFWJL._SX3000_.jpg"
          style={{ width: "100%" }}
          className="animate__animated animate__fadeIn"
        />
      </div>

      {/* CATEGORY CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          padding: "20px",
        }}
      >
        <CategoryBox
          title="Men's Fashion"
          img="https://wallpaperaccess.com/full/1448075.jpg"
          link="/category/men"
        />

        <CategoryBox
          title="Women's Fashion"
          img="https://tse2.mm.bing.net/th/id/OIP._3joFUB3ySescES6_p8UbAHaE8?pid=Api&P=0&h=180"
          link="/category/women"
        />

        <CategoryBox
          title="Kids Wear"
          img="https://nypost.com/wp-content/uploads/sites/2/2023/12/primary-copy.jpg"
          link="/category/kids"
        />

        <CategoryBox
          title="Footwear"
          img="https://tse1.mm.bing.net/th/id/OIP.h_Iz-gMqbgYphXsmghQqKAHaEK?pid=Api&P=0&h=180"
          link="/category/footwear"
        />
      </div>

      {/* PRODUCT SECTION */}
      <h2 style={{ marginLeft: "20px" }}>Trending Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "20px",
          padding: "20px",
        }}
        className="animate__animated animate__fadeInUp"
      >
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}

/* ============================
   CATEGORY BOX COMPONENT
   ============================ */
function CategoryBox({ title, img, link }) {
  return (
    <Link to={link} style={{ textDecoration: "none", color: "black" }}>
      <div
        className="animate__animated animate__fadeInUp"
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          cursor: "pointer",
          boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
        }}
      >
        <h3>{title}</h3>
        <img src={img} width="100%" style={{ borderRadius: "8px" }} />
      </div>
    </Link>
  );
}
