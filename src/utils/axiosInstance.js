/**
 * Enhanced Axios Instance with Interceptors
 * Features:
 * - Auto token injection
 * - Global error handling
 * - 401/403 handling
 * - Request/Response logging
 */

import axios from 'axios';
import { store } from '@/store';
import { setLogout } from '@/store/slice/login';
import { showSnackbar } from '@/store/slice/snackbar';
import { setLoader } from '@/store/slice/loader';
import { envConfig } from '@/config';

const { URL, API_PORT } = envConfig;

// Create axios instance with base configuration
const axiosInstance = axios.create({
  baseURL: `${URL}:${API_PORT}/`,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Get auth token from Redux store
    const state = store.getState();
    const token = state.login?.token;

    // Inject token if available
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Show loader for requests (optional)
    if (config.showLoader !== false) {
      store.dispatch(setLoader(true));
    }

    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
      });
    }

    return config;
  },
  (error) => {
    // Hide loader on request error
    store.dispatch(setLoader(false));

    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    // Hide loader on successful response
    store.dispatch(setLoader(false));

    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      console.log('✅ API Response:', {
        url: response.config.url,
        status: response.status,
        data: response.data,
      });
    }

    return response;
  },
  (error) => {
    // Hide loader on error
    store.dispatch(setLoader(false));

    const { response, message } = error;

    // Handle different error scenarios
    if (response) {
      // Server responded with error status
      const { status, data } = response;

      switch (status) {
        case 401:
          // Unauthorized - Token expired or invalid
          console.error('🔒 Unauthorized (401):', data);

          store.dispatch(setLogout());
          store.dispatch(showSnackbar({
            type: 'error',
            message: 'Session expired. Please login again.',
          }));

          // Redirect to login (only on client side)
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          break;

        case 403:
          // Forbidden - No permission
          console.error('🚫 Forbidden (403):', data);

          store.dispatch(showSnackbar({
            type: 'error',
            message: data?.message || 'Access denied. You do not have permission.',
          }));
          break;

        case 404:
          // Not Found
          console.error('🔍 Not Found (404):', data);

          store.dispatch(showSnackbar({
            type: 'error',
            message: data?.message || 'Resource not found.',
          }));
          break;

        case 422:
          // Validation Error
          console.error('⚠️ Validation Error (422):', data);

          store.dispatch(showSnackbar({
            type: 'warning',
            message: data?.message || 'Validation failed. Please check your input.',
          }));
          break;

        case 429:
          // Too Many Requests
          console.error('🚦 Too Many Requests (429):', data);

          store.dispatch(showSnackbar({
            type: 'warning',
            message: 'Too many requests. Please try again later.',
          }));
          break;

        case 500:
        case 502:
        case 503:
        case 504:
          // Server Errors
          console.error(`💥 Server Error (${status}):`, data);

          store.dispatch(showSnackbar({
            type: 'error',
            message: 'Server error. Please try again later.',
          }));
          break;

        default:
          // Other errors
          console.error(`❌ Error (${status}):`, data);

          store.dispatch(showSnackbar({
            type: 'error',
            message: data?.message || 'An error occurred. Please try again.',
          }));
      }
    } else if (message === 'Network Error') {
      // Network error (no internet, CORS, etc.)
      console.error('🌐 Network Error:', message);

      store.dispatch(showSnackbar({
        type: 'error',
        message: 'Network error. Please check your internet connection.',
      }));
    } else if (message.includes('timeout')) {
      // Request timeout
      console.error('⏱️ Request Timeout:', message);

      store.dispatch(showSnackbar({
        type: 'error',
        message: 'Request timeout. Please try again.',
      }));
    } else {
      // Unknown error
      console.error('❓ Unknown Error:', error);

      store.dispatch(showSnackbar({
        type: 'error',
        message: 'An unexpected error occurred.',
      }));
    }

    return Promise.reject(error);
  }
);

// Helper function for GET requests
export const get = (url, config = {}) => {
  return axiosInstance.get(url, config);
};

// Helper function for POST requests
export const post = (url, data = {}, config = {}) => {
  return axiosInstance.post(url, data, config);
};

// Helper function for PUT requests
export const put = (url, data = {}, config = {}) => {
  return axiosInstance.put(url, data, config);
};

// Helper function for DELETE requests
export const del = (url, config = {}) => {
  return axiosInstance.delete(url, config);
};

// Helper function for PATCH requests
export const patch = (url, data = {}, config = {}) => {
  return axiosInstance.patch(url, data, config);
};

export default axiosInstance;
