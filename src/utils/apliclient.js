import axios from "axios";
import encDecUtils from "./encryptdecrypt";
import validationUtils from "./validation";
import { envConfig } from "@/config";

/**
 * API Client with Request/Response Encryption
 * Author: Omkar Waghchaure
 */

// POST request wrapper
export function post(url, body, port, config) {
  const apiUrl = `${envConfig.URL}:${port}/${url}`;
  return axios.post(apiUrl, body, config);
}

// GET request wrapper
export function get(url, params, port, config) {
  const apiUrl = `${envConfig.URL}:${port}/${url}`;
  return axios.get(apiUrl, { params, ...config });
}

// Request interceptor - Encrypt outgoing data
axios.interceptors.request.use(
  (config) => {
    // Skip encryption for GET requests
    if (config.method === "get") return config;

    const { data } = config;

    // Skip encryption if already encrypted or is a nextjs_req
    if (data?.data || !Object.keys(data || {}).includes("nextjs_req")) {
      return config;
    }

    // Add request creation timestamp
    const dataObj = {
      ...data,
      req_creation_date: new Date().toISOString(),
    };

    // Remove sensitive fields before encryption
    delete dataObj.token;
    delete dataObj.nextjs_req;

    // Encrypt the data
    config.data = {
      data: encDecUtils.encrypt(JSON.stringify(dataObj), envConfig.ENCDECKEY),
    };

    return config;
  },
  (err) => Promise.reject(err)
);

// Response interceptor - Decrypt incoming data
axios.interceptors.response.use(
  (response) => {
    const responseData = response.data;

    // If already an object, no need to decrypt
    if (validationUtils.typeCheck(responseData) === "object") {
      return response;
    }

    // Decrypt the response
    try {
      const decryptedRes = JSON.parse(encDecUtils.decrypt(responseData));
      response.data = decryptedRes;
    } catch (error) {
      // If decryption fails, log in development
      if (process.env.NODE_ENV === "development") {
        console.error("Failed to decrypt response:", error);
      }
    }

    return response;
  },
  (err) => {
    const errorData = err?.response?.data;

    // If already an object, no need to decrypt
    if (validationUtils.typeCheck(errorData) === "object") {
      return Promise.reject(err);
    }

    // Try to decrypt error response
    try {
      const decryptedErr = JSON.parse(encDecUtils.decrypt(errorData));
      err.response.data = decryptedErr;
    } catch {
      // If decryption fails, leave error as is
    }

    return Promise.reject(err);
  }
);

export default { post, get };
