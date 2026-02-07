/**
 * Configuration constants
 */

export const uploadFilePath = {
  documents: '/uploads/documents/',
  images: '/uploads/images/',
  files: '/uploads/files/',
};

export const fileConfig = {
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: {
    images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    documents: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    all: ['*'],
  },
};

export default {
  uploadFilePath,
  fileConfig,
};
