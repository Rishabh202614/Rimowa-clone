import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5001";
const TOKEN_KEY = "admin_auth_token";
const USER_KEY = "admin_user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export const getAdminUser = () => {
  const rawUser = localStorage.getItem(USER_KEY);
  return rawUser ? JSON.parse(rawUser) : null;
};

export const setAdminUser = (user) => localStorage.setItem(USER_KEY, JSON.stringify(user));
export const removeAdminUser = () => localStorage.removeItem(USER_KEY);

export const clearAdminSession = () => {
  removeToken();
  removeAdminUser();
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      if (getAdminUser()?.role !== "admin") {
        clearAdminSession();
      }
    }

    return Promise.reject(error);
  }
);

export default api;
