import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"   // backend URL
});

// Auth
export const registerAPI = data => API.post("/auth/register", data);
export const loginAPI = data => API.post("/auth/login", data);

// Products
export const getProducts = params => API.get("/products", { params });
export const getProductById = id => API.get(`/products/${id}`);

// Orders
export const checkoutAPI = (token, data) =>
  API.post("/orders/checkout", data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export default API;
