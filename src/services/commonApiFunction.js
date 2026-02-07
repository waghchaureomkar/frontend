/**
 * Common API Functions
 */

import { apiClient } from "@/utils/apiClient";
import { endPoints, getApiPort } from "./endpoints";

export const commonApiCall = async (endpointKey, data = {}, method = "POST") => {
  try {
    const endpoint = endPoints[endpointKey];
    const port = getApiPort(endpointKey);

    const response = await apiClient({
      url: endpoint,
      method: method,
      data: data,
      port: port,
    });

    return response;
  } catch (error) {
    console.error("API Error:", error);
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
