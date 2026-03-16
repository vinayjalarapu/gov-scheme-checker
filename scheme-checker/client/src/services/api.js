import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export const checkEligibility = async (userData) => {
  const response = await api.post("/schemes/check", userData);
  return response.data;
};

export const getAllSchemes = async () => {
  const response = await api.get("/schemes/all");
  return response.data;
};

export const getSchemeById = async (id) => {
  const response = await api.get(`/schemes/${id}`);
  return response.data;
};

export default api;
