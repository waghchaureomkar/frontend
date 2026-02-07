/**
 * Sanitize Utility
 * Protects against XSS attacks by sanitizing user input
 */

import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitize HTML content to prevent XSS attacks
 * @param {string} dirty - Potentially unsafe HTML string
 * @param {object} config - DOMPurify configuration options
 * @returns {string} - Sanitized safe HTML string
 */
export const sanitizeHtml = (dirty, config = {}) => {
  if (!dirty || typeof dirty !== 'string') {
    return '';
  }

  const defaultConfig = {
    ALLOWED_TAGS: [
      'b', 'i', 'em', 'strong', 'a', 'p', 'br', 'span',
      'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'blockquote', 'code', 'pre'
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class', 'id'],
    ALLOW_DATA_ATTR: false,
    ...config,
  };

  return DOMPurify.sanitize(dirty, defaultConfig);
};

/**
 * Sanitize text content (strips all HTML tags)
 * Use this for plain text fields
 * @param {string} dirty - Potentially unsafe string
 * @returns {string} - Plain text without HTML tags
 */
export const sanitizeText = (dirty) => {
  if (!dirty || typeof dirty !== 'string') {
    return '';
  }

  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [], // No HTML tags allowed
    ALLOWED_ATTR: [],
  });
};

/**
 * Sanitize URL to prevent javascript: and data: URI attacks
 * @param {string} url - Potentially unsafe URL
 * @returns {string} - Safe URL or empty string
 */
export const sanitizeUrl = (url) => {
  if (!url || typeof url !== 'string') {
    return '';
  }

  // Remove dangerous protocols
  const dangerous = /^(javascript|data|vbscript):/i;
  if (dangerous.test(url)) {
    return '';
  }

  return DOMPurify.sanitize(url, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
};

/**
 * Sanitize object properties recursively
 * Useful for sanitizing API responses or form data
 * @param {object} obj - Object to sanitize
 * @param {array} keysToSanitize - Array of keys to sanitize (e.g., ['message', 'description'])
 * @returns {object} - Object with sanitized values
 */
export const sanitizeObject = (obj, keysToSanitize = []) => {
  if (!obj || typeof obj !== 'object') {
    return obj;
  }

  const sanitized = { ...obj };

  Object.keys(sanitized).forEach((key) => {
    if (keysToSanitize.includes(key) && typeof sanitized[key] === 'string') {
      sanitized[key] = sanitizeText(sanitized[key]);
    } else if (typeof sanitized[key] === 'object' && sanitized[key] !== null) {
      sanitized[key] = sanitizeObject(sanitized[key], keysToSanitize);
    }
  });

  return sanitized;
};

/**
 * Safe rendering helper for React components
 * Use with dangerouslySetInnerHTML
 * @param {string} html - HTML content to render
 * @returns {object} - Object with __html property
 */
export const createSafeMarkup = (html) => {
  return {
    __html: sanitizeHtml(html),
  };
};

export default {
  sanitizeHtml,
  sanitizeText,
  sanitizeUrl,
  sanitizeObject,
  createSafeMarkup,
};
