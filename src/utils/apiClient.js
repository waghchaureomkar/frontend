/**
 * API Client for making HTTP requests
 * Now uses enhanced axiosInstance with interceptors
 */

import axiosInstance from "./axiosInstance";

export const apiClient = async ({
  url,
  method = "GET",
  data = {},
  headers = {},
  showLoader = true,
}) => {
  try {
    const config = {
      method,
      url,
      headers,
      showLoader, // Control loader visibility
    };

    // Add data based on method
    if (method.toLowerCase() !== "get" && method.toLowerCase() !== "delete") {
      config.data = data;
    } else if (method.toLowerCase() === "get") {
      config.params = data;
    }

    const response = await axiosInstance(config);
    return response.data;
  } catch (error) {
    // Error handling is done by interceptors
    // Just re-throw the error
    throw error;
  }
};

export default apiClient;
