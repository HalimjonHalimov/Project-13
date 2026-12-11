import axios from "axios";
import {
  setAccessToken,
  getAccessToken,
  clearAccessToken,
} from "../../shared/auth/token.store";

const BASEURL = import.meta.env.BASEURL || "URL123";

export const api = axios.create({
  baseURL: BASEURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const refreshAPI = axios.create({
  baseURL: BASEURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let isAuthFailure = false;
let refreshPromise = null;

api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (!config.skipAuth && token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use
