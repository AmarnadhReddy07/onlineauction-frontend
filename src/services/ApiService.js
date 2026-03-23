import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto logout on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      window.dispatchEvent(new Event("authChange"));
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ── Auth ─────────────────────────────────────────────
// Backend expects: { name, email, password }
export const registerUser = (data) => api.post("/auth/register", data);
// Backend expects: { email, password }
export const loginUser = (data) => api.post("/auth/login", data);

// ── Products ─────────────────────────────────────────
export const getAllProducts  = ()     => api.get("/products");
export const getProductById  = (id)   => api.get(`/products/${id}`);
export const addProduct      = (data) => api.post("/products", data);
export const deleteProduct   = (id)   => api.delete(`/products/${id}`);

// ── Bids ──────────────────────────────────────────────
export const placeBid          = (productId, amount) => api.post("/bids", { productId, amount });
export const getMyBids         = ()          => api.get("/bids/my");
export const getBidsForProduct = (productId) => api.get(`/bids/product/${productId}`);

export default api;