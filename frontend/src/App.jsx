import "animate.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import Category from "./pages/Category";
import Checkout from "./pages/Checkout";
import FootwearPage from "./pages/FootwarePage";
import Home from "./pages/Home";
import KidsPage from "./pages/KidsPage";
import Login from "./pages/Login";
import MenPage from "./pages/MenPage";
import ProductDetails from "./pages/ProductDetails";
import Register from "./pages/Register";
import WomenPage from "./pages/WomenPage";
import "./styles/theme.css";
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/category/:category" element={<Category />} />
        <Route path="/men" element={<MenPage />} />
<Route path="/women" element={<WomenPage />} />
<Route path="/kids" element={<KidsPage />} />
<Route path="/footwear" element={<FootwearPage />} />
      </Routes>
    </BrowserRouter>
  );
}
