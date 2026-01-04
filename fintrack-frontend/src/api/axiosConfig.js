import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  
  if (config.url?.includes("/auth/")) {
    return config;
  }

  if (token && token !== "null" && token !== "undefined") {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;