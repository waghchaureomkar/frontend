/**
 * API Endpoints Configuration
 */

import { envConfig } from "@/config";
const { API_PORT } = envConfig;

export const endPoints = {
  // Authentication endpoints
  login: "api/login",
  signup: "api/signup",
  logout: "api/logout",
  verifyOtp: "api/verifyotp",
  resendOtp: "api/resendotp",

  // User endpoints
  getUserProfile: "api/user/profile",
  updateUserProfile: "api/user/update",
};

export const ports = {
  auth: ["login", "signup", "logout", "verifyOtp", "resendOtp"],
  user: ["getUserProfile", "updateUserProfile"],
};

export const getApiPort = (key) => {
  if (ports?.auth?.includes(key)) {
    return API_PORT;
  } else if (ports?.user?.includes(key)) {
    return API_PORT;
  }
  return API_PORT; // default port
};
