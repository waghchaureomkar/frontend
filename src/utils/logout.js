import { clearAuthCookies } from "./cookies";

/**
 * Logout Utility
 * Handles complete logout process - clears cookies, localStorage, and redirects
 * Author: Omkar Waghchaure
 */

/**
 * Perform complete logout
 * @param {Function} dispatch - Redux dispatch function
 * @param {Function} router - Next.js router
 * @param {Function} setLogout - Redux logout action
 */
export const performLogout = (dispatch, router, setLogout) => {
  // Clear authentication cookies
  clearAuthCookies();

  // Clear localStorage
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("redirectAfterLogin");
  }

  // Clear Redux state
  if (dispatch && setLogout) {
    dispatch(setLogout());
  }

  // Clear user slice if needed
  // dispatch(clearUser());

  // Redirect to login page
  if (router) {
    router.push("/login");
  } else if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
};
