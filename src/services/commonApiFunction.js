/**
 * Common API Functions
 * Author: Omkar Waghchaure
 */

import { APISTATUS } from "@/lib/constants";
import { store } from "@/store";
import { setLoader } from "@/store/slice/loader";
import { showSnackbar } from "@/store/slice/snackbar";
import { setLogout } from "@/store/slice/login";
import axios from "axios";

// API Configuration
const API_CONFIG = {
  baseURL: typeof window !== "undefined" ? window.location.origin : "",
  timeout: 30000,
};

/**
 * Get token safely (SSR compatible)
 */
const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
};

/**
 * Handle API errors based on status code
 */
const handleApiError = (statusCode, message) => {
  switch (statusCode) {
    case 401:
      // Unauthorized - logout user
      store.dispatch(setLogout());
      store.dispatch(
        showSnackbar({
          type: "error",
          message: message || "Session expired. Please login again.",
        })
      );
      if (typeof window !== "undefined") {
        const currentPath = window.location.pathname;
        if (currentPath !== "/" && currentPath !== "/login") {
          window.location.href = "/login";
        }
      }
      break;

    case 403:
      store.dispatch(
        showSnackbar({
          type: "error",
          message: message || "Access denied",
        })
      );
      break;

    case 404:
      store.dispatch(
        showSnackbar({
          type: "error",
          message: message || "Resource not found",
        })
      );
      break;

    case 500:
    case 502:
    case 503:
      store.dispatch(
        showSnackbar({
          type: "error",
          message: message || "Server error. Please try again later.",
        })
      );
      break;

    default:
      if (statusCode >= 400) {
        store.dispatch(
          showSnackbar({
            type: "error",
            message: message || "Something went wrong",
          })
        );
      }
  }
};

/**
 * Dynamic API function - for login/signup flow
 * @param {Object} req - Request object with key and payload
 * @param {boolean} loader - Show loader or not
 * @param {boolean} popup - Show popup notification or not
 * @param {boolean} showSuccessPopup - Show success notification
 * @returns {Promise} API response
 */
export const commonApiFunction = async (
  req,
  loader = true,
  popup = true,
  showSuccessPopup = false
) => {
  try {
    // Validate request
    if (!req || !req.key) {
      throw new Error("API key is required");
    }

    // Show loader
    if (loader) {
      store.dispatch(setLoader(true));
    }

    // Get token
    const token = getToken();

    // Log in development
    if (process.env.NODE_ENV === "development") {
      console.log("🚀 API Request:", {
        key: req.key,
        payload: req.payload,
        hasToken: !!token,
      });
    }

    // Make API call
    const res = await axios.post(
      `${API_CONFIG.baseURL}/api/dynamic?id=${req.key}`,
      req,
      {
        headers: {
          token: token || "",
          "Content-Type": "application/json",
        },
        timeout: API_CONFIG.timeout,
      }
    );

    // Hide loader
    if (loader) {
      store.dispatch(setLoader(false));
    }

    // Extract response data
    const { statusCode, message, status } = res?.data || {};

    // Log in development
    if (process.env.NODE_ENV === "development") {
      console.log("✅ API Response:", {
        statusCode,
        status,
        message,
      });
    }

    // Handle error status codes
    if (statusCode && statusCode >= 400) {
      handleApiError(statusCode, message);
      throw new Error(message || "API request failed");
    }

    // Show success popup if requested
    if (popup && showSuccessPopup && status === "SUCCESS") {
      store.dispatch(
        showSnackbar({
          type: APISTATUS?.[status] || "success",
          message: message || "Success",
        })
      );
    }

    // Show error popup for failed status
    if (popup && status === "FAILURE") {
      store.dispatch(
        showSnackbar({
          type: APISTATUS?.[status] || "error",
          message: message || "Operation failed",
        })
      );
    }

    return res;
  } catch (error) {
    // Hide loader on error
    if (loader) {
      store.dispatch(setLoader(false));
    }

    // Log error in development
    if (process.env.NODE_ENV === "development") {
      console.error("❌ API Error:", error);
    }

    // Handle network errors
    if (error.code === "ECONNABORTED") {
      store.dispatch(
        showSnackbar({
          type: "error",
          message: "Request timeout. Please try again.",
        })
      );
    } else if (error.message === "Network Error") {
      store.dispatch(
        showSnackbar({
          type: "error",
          message: "Network error. Please check your connection.",
        })
      );
    } else if (!error.response && popup) {
      store.dispatch(
        showSnackbar({
          type: "error",
          message: error.message || "Something went wrong",
        })
      );
    }

    // Re-throw error for caller to handle
    throw error;
  }
};

// Legacy API functions - for other API calls
import { apiClient } from "@/utils/apiClient";
import { endPoints, getApiPort } from "./endpoints";

/**
 * Common API call using endpoint keys
 */
export const commonApiCall = async (
  endpointKey,
  data = {},
  method = "POST"
) => {
  try {
    const endpoint = endPoints[endpointKey];
    const port = getApiPort(endpointKey);

    if (!endpoint) {
      throw new Error(`Endpoint not found: ${endpointKey}`);
    }

    const response = await apiClient({
      url: endpoint,
      method: method,
      data: data,
      port: port,
    });

    return response;
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("API Error:", error);
    }
    throw error;
  }
};

export const commonGetApiCall = (endpointKey, params = {}) => {
  return commonApiCall(endpointKey, params, "GET");
};

export const commonPostApiCall = (endpointKey, data = {}) => {
  return commonApiCall(endpointKey, data, "POST");
};

export const commonPutApiCall = (endpointKey, data = {}) => {
  return commonApiCall(endpointKey, data, "PUT");
};

export const commonDeleteApiCall = (endpointKey, data = {}) => {
  return commonApiCall(endpointKey, data, "DELETE");
};
