import axios from "axios";
import {
  setAccessToken,
  getAccessToken,
  clearAccessToken,
} from "../../shared/auth/token.store";

import { triggerAuthFailure } from "../../shared/auth/auth.failure";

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

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originRequest = error.config;
    if (error.response?.status !== 401 || !originRequest) {
      return Promise.reject(error);
    }

    if (originRequest.skipAuthFailure || originRequest._retry) {
      return Promise.reject(error);
    }

    if (isAuthFailure) {
      return Promise.reject(error);
    }

    originRequest._retry = true;
    try {
      if (!refreshPromise) {
        refreshPromise = refreshAPI
          .post("auth/refresh")
          .then((response) => {
            const newAccessToken = response.data?.accessToken;
            setAccessToken(newAccessToken);
            return newAccessToken;
          })
          .catch((refreshError) => {
            isAuthFailure = true;
            clearAccessToken();
            triggerAuthFailure();
            return Promise.reject(refreshError);
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;
      originRequest.headers.Authorization = `Bearer ${newToken}`;
      return api(originRequest);
    } catch (error) {
      return Promise.reject(error);
    }
  },
);

export const resetAuthFailure = () => {
  isAuthFailure = false;
};
