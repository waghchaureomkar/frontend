/**
 * API Endpoints Configuration
 * Backend API v1 endpoints
 */

import { envConfig } from "@/config";
const { API_PORT } = envConfig;

export const endPoints = {
  // Authentication endpoints - Backend API v1
  login: "api/v1/auth/login",
  signup: "api/v1/auth/signup",
  verifySignup: "api/v1/auth/verify-signup",
  logout: "api/v1/auth/logout",

  // OTP Login
  loginWithOtpRequest: "api/v1/auth/login-with-otp/request",
  loginWithOtpVerify: "api/v1/auth/login-with-otp/verify",

  // Password Management
  forgotPassword: "api/v1/auth/forgot-password",
  resetPassword: "api/v1/auth/reset-password",
  changePassword: "api/v1/auth/change-password",

  // OTP Management
  resendOtp: "api/v1/auth/resend-otp",

  // Token Management
  refreshToken: "api/v1/auth/refresh-token",

  // Profile endpoints
  getProfile: "api/v1/auth/profile",
  updateProfile: "api/v1/auth/profile",

  // User Management endpoints
  getUserProfile: "api/v1/users/profile",
  updateUserProfile: "api/v1/users/update",
};

export const ports = {
  auth: [
    "login",
    "signup",
    "verifySignup",
    "logout",
    "loginWithOtpRequest",
    "loginWithOtpVerify",
    "forgotPassword",
    "resetPassword",
    "changePassword",
    "resendOtp",
    "refreshToken",
    "getProfile",
    "updateProfile",
  ],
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
