/**
 * Common File API Functions
 */

import { apiClient } from "@/utils/apiClient";

export const commonFileApiFuntion = async (endpoint, formData, method = "POST") => {
  try {
    const response = await apiClient({
      url: endpoint,
      method: method,
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response;
  } catch (error) {
    console.error("File API Error:", error);
    throw error;
  }
};

export const uploadFile = async (file, uploadPath) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('uploadPath', uploadPath);

  return commonFileApiFuntion('api/upload', formData, 'POST');
};

export const deleteFile = async (filePath) => {
  return commonFileApiFuntion('api/delete-file', { filePath }, 'DELETE');
};

export default {
  commonFileApiFuntion,
  uploadFile,
  deleteFile,
};
