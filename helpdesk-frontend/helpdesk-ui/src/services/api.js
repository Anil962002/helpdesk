import axios from "axios";
import keycloak from "../keycloak";

const api = axios.create({
  //baseURL: "http://localhost:8085/api",

  baseURL: import.meta.env.VITE_API_URL,

  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  if (keycloak.token) {
    await keycloak.updateToken(30);
    config.headers.Authorization = `Bearer ${keycloak.token}`;
  }
  return config;
});

export default api;