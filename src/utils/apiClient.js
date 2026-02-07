/**
 * API Client for making HTTP requests
 */

import axios from "axios";
import { envConfig } from "@/config";

const { URL } = envConfig;

export const apiClient = async ({ url, method = "GET", data = {}, port = 4000, headers = {} }) => {
  try {
    const baseURL = `${URL}:${port}/`;

    const config = {
      method,
      url: `${baseURL}${url}`,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    };

    if (method.toLowerCase() !== "get") {
      config.data = data;
    } else {
      config.params = data;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error("API Client Error:", error);
    throw error;
  }
};

export default apiClient;
