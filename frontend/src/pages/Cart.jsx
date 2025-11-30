import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(()=>{
    return JSON.parse(localStorage.getItem("cart")||"[]")
  });
  const navigate = useNavigate();

  const remove = (index) => {
    let updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div style={{ background: "#EAEDED", minHeight: "100vh", padding: "20px" }}>
      
      <button onClick={() => navigate(-1)} style={backBtn}>
        ← Back
      </button>

      <h1>Your Cart</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        
        {/* CART ITEMS */}
        <div style={{ flex: 3 }}>
          {cart.length === 0 && <h3>Cart is Empty</h3>}

          {cart.map((item, i) => (
            <div key={i} style={card}>
              <img
                src={item.imageUrl || "https://via.placeholder.com/150"}
                width="130"
                height="130"
              />

              <div style={{ marginLeft: "20px" }}>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button style={removeBtn} onClick={() => remove(i)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div style={summaryBox}>
          <h2>Total: ₹{total}</h2>

          <Link to="/checkout">
            <button style={buyBtn}>Proceed to Buy</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const card = {
  background: "white",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
};

const removeBtn = {
  background: "red",
  padding: "6px 10px",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const backBtn = {
  background: "black",
  color: "white",
  padding: "7px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  marginBottom: "20px",
};

const summaryBox = {
  flex: 1,
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  height: "150px",
};

const buyBtn = {
  width: "100%",
  marginTop: "10px",
  padding: "12px"
}
