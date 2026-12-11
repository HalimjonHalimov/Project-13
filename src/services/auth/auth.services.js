import { resetAuthFailure } from "../../lib/api/axios";
import {
  clearAccessToken,
  setAccessToken,
} from "../../shared/auth/token.store";
import { getCurrentUserRequest, loginRequest, logoutRequest } from "./auth.api";

export const login = async (data) => {
  const response = await loginRequest(data);

  setAccessToken(response.data?.accessToken);
  resetAuthFailure();
  return response;
};

export const getCurrentUser = async () => {
  const response = await getCurrentUserRequest();
  return response;
};

export const logout = async () => {
  try {
    await logoutRequest();
  } catch (error) {
    return Promise.reject(error);
  } finally {
    clearAccessToken();
    resetAuthFailure();
  }
};
