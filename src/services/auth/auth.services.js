import { resetIsAuthFailure } from "../../shared/auth/auth.failure";
import {
  clearAccessToken,
  setAccessToken,
} from "../../shared/auth/token.store";
import { getCurrentUserRequest, loginRequest, logoutRequest } from "./auth.api";

export const login = async (data) => {
  const response = await loginRequest(data);

  setAccessToken(response.data?.accessToken);
  resetIsAuthFailure();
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
    resetIsAuthFailure();
  }
};
