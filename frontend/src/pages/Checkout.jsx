import { checkoutAPI } from "../api/api";

export default function Checkout() {
  const submitOrder = async () => {
    const token = localStorage.getItem("token");
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const items = cart.map(c => ({
      productId: c.id,
      size: "M",
      qty: 1
    }));

    await checkoutAPI(token, { items });

    alert("Order placed successfully!");
    localStorage.removeItem("cart");
  };

  return (
    <div className="page animate__animated animate__fadeInUp">
      <h1>Checkout</h1>
      <button className="btn" onClick={submitOrder}>Confirm Order</button>
    </div>
  );
}
