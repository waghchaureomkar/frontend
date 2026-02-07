import { endPoints, getApiPort } from "@/services/endpoints";
import apiUtils, { HTTP_STATUS } from "@/utils/api";
import axios from "axios";
import { NextResponse } from "next/server";
import { envConfig } from "@/config";

/**
 * Dynamic API Route - Proxy endpoint for all API calls
 * Author: Omkar Waghchaure
 *
 * This endpoint acts as a proxy between frontend and backend
 * - Forwards requests to appropriate backend services (NO encryption)
 * - Manages authentication tokens
 * - Logs requests in development
 * - Converts backend response format to frontend format
 */

/**
 * Transform backend response format to frontend format
 * Backend: { success, code, message, data, meta }
 * Frontend: { statusCode, status, response, message }
 */
function transformBackendResponse(backendResponse, httpStatus = 200) {
  // If already in frontend format, return as is
  if (backendResponse?.statusCode && backendResponse?.status) {
    return backendResponse;
  }

  // Backend response format
  const { success, code, message, data, error } = backendResponse;

  // Transform to frontend format
  return {
    statusCode: httpStatus,
    status: success ? "SUCCESS" : "FAILURE",
    message: message || (success ? "Operation successful" : "Operation failed"),
    response: data || null,
    error: error || null,
    code: code || null,
  };
}

export async function POST(request) {
  const startTime = Date.now();

  try {
    // Parse request body
    const data = await request.json();
    const { key, payload } = data;

    // Validate required fields using utility
    const validationError = apiUtils.validateRequired(data, ["key"]);
    if (validationError) {
      return NextResponse.json(validationError, {
        status: HTTP_STATUS.BAD_REQUEST,
      });
    }

    // Get endpoint and port from configuration
    const url = endPoints?.[key];
    const apiPort = getApiPort(key);

    // Check if endpoint exists
    if (!url) {
      return NextResponse.json(
        {
          statusCode: HTTP_STATUS.NOT_FOUND,
          message: `Endpoint not found for key: ${key}`,
          status: "FAILURE",
        },
        { status: HTTP_STATUS.NOT_FOUND }
      );
    }

    // Extract headers using utility methods
    const { token } = apiUtils.checkAuth(request);
    const ip = apiUtils.getClientIp(request);
    const userAgent = apiUtils.getUserAgent(request);
    const origin = request?.headers.get("Origin");

    // Log request using utility
    apiUtils.logRequest(key, {
      endpoint: url,
      port: apiPort,
      hasToken: !!token,
      hasPayload: !!payload,
      ip,
    });

    // Build full backend URL
    const backendUrl = `${envConfig.URL}:${apiPort}/${url}`;

    // Forward request to backend (NO encryption)
    const result = await axios.post(
      backendUrl,
      payload || {}, // Send payload as-is without encryption
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
          "X-Forwarded-For": ip,
          Origin: origin || "",
          "User-Agent": userAgent,
        },
        timeout: 30000, // 30 seconds timeout
      }
    );

    // Calculate response time
    const responseTime = Date.now() - startTime;

    // Transform backend response to frontend format
    const transformedResponse = transformBackendResponse(
      result.data,
      result.status || 200
    );

    // Log response using utility
    apiUtils.logResponse(key, {
      statusCode: transformedResponse.statusCode,
      status: transformedResponse.status,
      responseTime: `${responseTime}ms`,
    });

    // Return successful response
    return NextResponse.json(transformedResponse);
  } catch (error) {
    // Calculate error response time
    const errorTime = Date.now() - startTime;

    // Log error with response time
    if (process.env.NODE_ENV === "development") {
      console.error("❌ Dynamic API Error:", {
        message: error?.message,
        response: error?.response?.data,
        status: error?.response?.status,
        responseTime: `${errorTime}ms`,
      });
    }

    // If backend returned an error response, transform it
    if (error?.response?.data) {
      const backendError = error.response.data;
      const httpStatus = error.response.status || 500;

      // Transform backend error response
      const transformedError = transformBackendResponse(backendError, httpStatus);

      return NextResponse.json(transformedError, { status: httpStatus });
    }

    // For network/timeout errors, use utility
    return apiUtils.errorResponse(NextResponse, error);
  }
}

/**
 * GET method - Return API documentation
 */
export async function GET() {
  return NextResponse.json({
    name: "Dynamic API Endpoint",
    version: "1.0.0",
    description: "Proxy endpoint for all backend API calls (direct, no encryption)",

    usage: {
      method: "POST",
      endpoint: "/api/dynamic",
      contentType: "application/json",

      headers: {
        token: "your_auth_token (optional)",
        "Content-Type": "application/json",
      },

      body: {
        key: "endpoint_key (required)",
        payload: {
          description: "Your request data (optional)",
          example: {
            username: "user@example.com",
            password: "secure_password",
          },
        },
      },
    },

    features: [
      "Direct backend communication (no encryption)",
      "Token-based authentication",
      "Request validation",
      "Error handling",
      "Development logging",
      "Response time tracking",
      "Backend response format transformation",
    ],

    availableEndpoints: Object.keys(endPoints),

    statusCodes: {
      200: "Success",
      400: "Bad Request - Missing required fields",
      401: "Unauthorized - Invalid or missing token",
      404: "Not Found - Endpoint key not found",
      422: "Validation Error",
      500: "Internal Server Error",
      503: "Service Unavailable",
      504: "Gateway Timeout",
    },

    examples: [
      {
        name: "Login Request",
        request: {
          key: "login",
          payload: {
            username: "user@example.com",
            password: "secure_password",
          },
        },
      },
      {
        name: "Protected Request",
        request: {
          key: "getUserProfile",
          payload: {},
        },
        headers: {
          token: "your_jwt_token_here",
        },
      },
    ],
  });
}
