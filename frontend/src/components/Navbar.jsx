import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        padding: "15px 20px",
        background: "white",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Link
        style={{
          color: "#111",
          fontSize: "24px",
          fontWeight: "bold",
          textDecoration: "none",
        }}
        to="/"
      >
        ClothingBrand
      </Link>

      <div>
        <Link className="nav-item" to="/cart">Cart</Link>
        <Link className="nav-item" to="/login">Login</Link>
        <Link className="nav-item" to="/register">Register</Link>
      </div>

      <style>
        {`
          .nav-item {
            margin-left: 20px;
            color: #111;
            text-decoration: none;
            font-weight: 500;
          }
          .nav-item:hover {
            color: #0073e6;
          }
        `}
      </style>
    </nav>
  );
}
