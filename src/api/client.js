import axios from "axios";

const raw = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
export const API_BASE_URL = raw.replace(/\/$/, "");

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

/**
 * If original API needs auth later, enable this:
 *
 * apiClient.interceptors.request.use((config) => {
 *   const token = localStorage.getItem("token");
 *   if (token) config.headers.Authorization = `Bearer ${token}`;
 *   return config;
 * });
 */
