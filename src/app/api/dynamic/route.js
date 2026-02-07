import { endPoints, getApiPort } from "@/services/endpoints";
import apiUtils, { HTTP_STATUS } from "@/utils/api";
import { post } from "@/utils/apliclient";
import { NextResponse } from "next/server";

/**
 * Dynamic API Route - Proxy endpoint for all API calls
 * Author: Omkar Waghchaure
 *
 * This endpoint acts as a proxy between frontend and backend
 * - Handles encryption/decryption
 * - Forwards requests to appropriate backend services
 * - Manages authentication tokens
 * - Logs requests in development
 */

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

    // Forward request to backend
    const result = await post(
      url,
      {
        ...payload,
        nextjs_req: true, // Flag to indicate request from Next.js
      },
      apiPort,
      {
        headers: {
          AUTHORIZATION: token || "",
          requesterIp: ip,
          origin: origin || "",
          "user-agent": userAgent,
        },
        timeout: 30000, // 30 seconds timeout
      }
    );

    // Calculate response time
    const responseTime = Date.now() - startTime;

    // Log response using utility
    apiUtils.logResponse(key, {
      statusCode: result.data?.statusCode,
      status: result.data?.status,
      responseTime: `${responseTime}ms`,
    });

    // Return successful response
    return NextResponse.json(result.data);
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

    // Return formatted error response using utility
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
    description: "Proxy endpoint for all backend API calls with encryption",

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
      "Automatic request/response encryption",
      "Token-based authentication",
      "Request validation",
      "Error handling",
      "Development logging",
      "Response time tracking",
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
