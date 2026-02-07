import Cookies from "js-cookie";

/**
 * Cookie Utility Functions
 * Centralized cookie management with security best practices
 * Author: Omkar Waghchaure
 */

// Cookie names
export const COOKIE_NAMES = {
  AUTH_TOKEN: "auth_token",
  REFRESH_TOKEN: "refresh_token",
};

// Cookie options
const COOKIE_OPTIONS = {
  expires: 7, // 7 days
  secure: process.env.NODE_ENV === "production", // Only HTTPS in production
  sameSite: "strict", // CSRF protection
  path: "/", // Available across all routes
};

/**
 * Set authentication token in cookie
 */
export const setAuthToken = (token) => {
  if (!token) return;
  Cookies.set(COOKIE_NAMES.AUTH_TOKEN, token, COOKIE_OPTIONS);
};

/**
 * Get authentication token from cookie
 */
export const getAuthToken = () => {
  return Cookies.get(COOKIE_NAMES.AUTH_TOKEN);
};

/**
 * Remove authentication token from cookie
 */
export const removeAuthToken = () => {
  Cookies.remove(COOKIE_NAMES.AUTH_TOKEN, { path: "/" });
};

/**
 * Set refresh token in cookie
 */
export const setRefreshToken = (token) => {
  if (!token) return;
  Cookies.set(COOKIE_NAMES.REFRESH_TOKEN, token, {
    ...COOKIE_OPTIONS,
    expires: 30, // 30 days for refresh token
  });
};

/**
 * Get refresh token from cookie
 */
export const getRefreshToken = () => {
  return Cookies.get(COOKIE_NAMES.REFRESH_TOKEN);
};

/**
 * Remove refresh token from cookie
 */
export const removeRefreshToken = () => {
  Cookies.remove(COOKIE_NAMES.REFRESH_TOKEN, { path: "/" });
};

/**
 * Clear all authentication cookies
 */
export const clearAuthCookies = () => {
  removeAuthToken();
  removeRefreshToken();
};

/**
 * Check if user is authenticated (has valid token in cookie)
 */
export const isAuthenticated = () => {
  return !!getAuthToken();
};
