import axios from "axios";
import { API_URL } from "../config";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Expired/invalid session -> back to login.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      window.location.assign(`${import.meta.env.BASE_URL}admin/login`); // BASE_URL is "/staff/" in production
    }
    return Promise.reject(error);
  }
);

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

export default api;
