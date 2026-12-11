import { api } from "../../lib/api/axios";

export const loginRequest = (data) => {
  return api.post("auth/login", data, {
    skipAuth: true,
    skipAuthFailure: true,
  });
};

export const getCurrentUserRequest = () => {
  return api.post("auth/me");
};

export const logoutRequest = () => {
  return api.post("auth/logout", null, { skipAuthFailure: true });
};
