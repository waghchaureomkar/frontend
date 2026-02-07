/**
 * API Utilities
 * Comprehensive utilities for API route handling
 * Author: Omkar Waghchaure
 */

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
};

// Error code mappings
const ERROR_CODES = {
  ECONNABORTED: { statusCode: HTTP_STATUS.GATEWAY_TIMEOUT, message: "Request timeout" },
  ECONNREFUSED: { statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE, message: "Service unavailable" },
  ENOTFOUND: { statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE, message: "Service not found" },
  ETIMEDOUT: { statusCode: HTTP_STATUS.GATEWAY_TIMEOUT, message: "Connection timeout" },
  NETWORK_ERROR: { statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE, message: "Network error" },
};

// Status code to message mapping
const STATUS_MESSAGES = {
  [HTTP_STATUS.UNAUTHORIZED]: "Unauthorized access",
  [HTTP_STATUS.FORBIDDEN]: "Access denied",
  [HTTP_STATUS.NOT_FOUND]: "Resource not found",
  [HTTP_STATUS.UNPROCESSABLE]: "Validation failed",
  [HTTP_STATUS.TOO_MANY_REQUESTS]: "Too many requests. Please try again later.",
  [HTTP_STATUS.INTERNAL_SERVER]: "Internal server error",
  [HTTP_STATUS.BAD_GATEWAY]: "Bad gateway",
  [HTTP_STATUS.SERVICE_UNAVAILABLE]: "Service unavailable. Please try again later.",
  [HTTP_STATUS.GATEWAY_TIMEOUT]: "Gateway timeout",
};

const apiUtils = {
  /**
   * Create success response
   * @param {Response} res - Next.js Response object
   * @param {Object} data - Response data
   * @param {string} message - Success message
   * @param {number} statusCode - HTTP status code
   * @returns {Response} Formatted success response
   */
  successResponse(res, data = {}, message = "Success", statusCode = HTTP_STATUS.OK) {
    return res.json({
      statusCode,
      status: "SUCCESS",
      message,
      response: data,
    });
  },

  /**
   * Create error response with proper formatting
   * @param {Response} res - Next.js Response object
   * @param {Error} errorObj - Error object
   * @returns {Response} Formatted error response
   */
  errorResponse(res, errorObj) {
    // Log error in development
    if (process.env.NODE_ENV === "development") {
      console.error("❌ API Route Error:", {
        message: errorObj?.message,
        code: errorObj?.code,
        response: errorObj?.response?.data,
        status: errorObj?.response?.status,
        stack: errorObj?.stack,
      });
    }

    // Handle axios response errors
    if (errorObj?.response) {
      const errorData = errorObj.response.data;
      const status = errorObj.response.status;

      return res.json(
        this.formatErrorResponse(status, errorData),
        { status }
      );
    }

    // Handle network/timeout errors
    if (errorObj?.code && ERROR_CODES[errorObj.code]) {
      const { statusCode, message } = ERROR_CODES[errorObj.code];
      return res.json({
        statusCode,
        message: errorObj?.message || message,
        status: "FAILURE",
      });
    }

    // Handle network error (no code)
    if (errorObj?.message === "Network Error") {
      return res.json({
        statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
        message: "Network error. Please check your connection.",
        status: "FAILURE",
      });
    }

    // Generic error fallback
    return res.json({
      statusCode: HTTP_STATUS.INTERNAL_SERVER,
      message: errorObj?.message || "Something went wrong",
      status: "FAILURE",
    });
  },

  /**
   * Format error response based on status code
   * @param {number} status - HTTP status code
   * @param {Object} errorData - Error data from backend
   * @returns {Object} Formatted error object
   */
  formatErrorResponse(status, errorData = {}) {
    const baseResponse = {
      statusCode: status,
      status: "FAILURE",
    };

    // Get default message for status code
    const defaultMessage = STATUS_MESSAGES[status] || "An error occurred";

    switch (status) {
      case HTTP_STATUS.UNAUTHORIZED:
        return {
          ...baseResponse,
          ...errorData,
          message: errorData?.message || defaultMessage,
        };

      case HTTP_STATUS.FORBIDDEN:
        return {
          ...baseResponse,
          message: errorData?.message || defaultMessage,
        };

      case HTTP_STATUS.NOT_FOUND:
        return {
          ...baseResponse,
          message: errorData?.message || defaultMessage,
        };

      case HTTP_STATUS.UNPROCESSABLE:
        return {
          ...baseResponse,
          message: errorData?.message || defaultMessage,
          errors: errorData?.errors || [],
        };

      case HTTP_STATUS.TOO_MANY_REQUESTS:
        return {
          ...baseResponse,
          message: errorData?.message || defaultMessage,
          retryAfter: errorData?.retryAfter,
        };

      case HTTP_STATUS.INTERNAL_SERVER:
      case HTTP_STATUS.BAD_GATEWAY:
      case HTTP_STATUS.SERVICE_UNAVAILABLE:
      case HTTP_STATUS.GATEWAY_TIMEOUT:
        return {
          ...baseResponse,
          message: defaultMessage,
        };

      default:
        return {
          ...baseResponse,
          ...errorData,
          message: errorData?.message || defaultMessage,
        };
    }
  },

  /**
   * Validate required fields in request
   * @param {Object} data - Request data
   * @param {Array<string>} fields - Required field names
   * @returns {Object|null} Error object if validation fails, null if success
   */
  validateRequired(data, fields = []) {
    const missing = [];

    for (const field of fields) {
      if (!data?.[field]) {
        missing.push(field);
      }
    }

    if (missing.length > 0) {
      return {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: `Missing required fields: ${missing.join(", ")}`,
        status: "FAILURE",
        errors: missing.map((field) => ({
          field,
          message: `${field} is required`,
        })),
      };
    }

    return null;
  },

  /**
   * Create validation error response
   * @param {Response} res - Next.js Response object
   * @param {Array} errors - Array of validation errors
   * @returns {Response} Validation error response
   */
  validationError(res, errors = []) {
    return res.json({
      statusCode: HTTP_STATUS.UNPROCESSABLE,
      message: "Validation failed",
      status: "FAILURE",
      errors,
    });
  },

  /**
   * Extract client IP from request
   * @param {Request} request - Next.js Request object
   * @returns {string} Client IP address
   */
  getClientIp(request) {
    const forwarded = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");

    if (forwarded) {
      return forwarded.split(",")[0].trim();
    }

    if (realIp) {
      return realIp;
    }

    return request.headers.get("host") || "unknown";
  },

  /**
   * Extract user agent from request
   * @param {Request} request - Next.js Request object
   * @returns {string} User agent string
   */
  getUserAgent(request) {
    return request.headers.get("user-agent") || "unknown";
  },

  /**
   * Check if request has valid authorization
   * Checks cookies first, then headers
   * @param {Request} request - Next.js Request object
   * @returns {Object} { isValid, token }
   */
  checkAuth(request) {
    // Check cookie first (most secure)
    const cookieToken = request.cookies?.get("auth_token")?.value;

    // Fall back to headers
    const headerToken = request.headers.get("token") ||
                        request.headers.get("authorization")?.replace("Bearer ", "");

    const token = cookieToken || headerToken;

    return {
      isValid: !!token,
      token: token || null,
    };
  },

  /**
   * Log API request (only in development)
   * @param {string} key - API key/endpoint identifier
   * @param {Object} details - Request details
   */
  logRequest(key, details = {}) {
    if (process.env.NODE_ENV === "development") {
      console.log("🔵 API Request:", {
        key,
        timestamp: new Date().toISOString(),
        ...details,
      });
    }
  },

  /**
   * Log API response (only in development)
   * @param {string} key - API key/endpoint identifier
   * @param {Object} details - Response details
   */
  logResponse(key, details = {}) {
    if (process.env.NODE_ENV === "development") {
      console.log("✅ API Response:", {
        key,
        timestamp: new Date().toISOString(),
        ...details,
      });
    }
  },

  /**
   * HTTP Status codes constant
   */
  HTTP_STATUS,

  /**
   * Check if status code is an error
   * @param {number} statusCode - HTTP status code
   * @returns {boolean} True if error status
   */
  isErrorStatus(statusCode) {
    return statusCode >= 400;
  },

  /**
   * Check if status code is success
   * @param {number} statusCode - HTTP status code
   * @returns {boolean} True if success status
   */
  isSuccessStatus(statusCode) {
    return statusCode >= 200 && statusCode < 300;
  },
};

export default apiUtils;
export { HTTP_STATUS };
