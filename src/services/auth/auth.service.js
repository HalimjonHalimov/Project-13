import { api } from "../../lib/api/axios";

export const fetchingLoginRequest = () => {
  return api.post("auth/login");
};

export const fetchingLoginRefresh = () => {
  return api.get("auth/me");
};

export const fetchingLogout = () => {
  return api.post("auth/logout");
};
