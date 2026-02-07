/**
 * useSafeInput Hook
 * Automatically sanitizes input values to prevent XSS attacks
 */

import { useState, useCallback } from 'react';
import { sanitizeText, sanitizeHtml } from '@/utils/sanitize';

/**
 * Hook for safe input handling with automatic sanitization
 * @param {string} initialValue - Initial value for input
 * @param {object} options - Configuration options
 * @returns {object} - { value, setValue, safeValue, handleChange }
 */
export const useSafeInput = (initialValue = '', options = {}) => {
  const {
    sanitizeOnChange = true, // Sanitize immediately on change
    allowHtml = false,        // Allow HTML tags or strip all
    maxLength = null,         // Maximum length limit
  } = options;

  const [value, setValue] = useState(initialValue);
  const [safeValue, setSafeValue] = useState(
    allowHtml ? sanitizeHtml(initialValue) : sanitizeText(initialValue)
  );

  const handleChange = useCallback((event) => {
    const inputValue = event.target?.value || event;

    // Apply max length if specified
    const trimmedValue = maxLength ? inputValue.slice(0, maxLength) : inputValue;

    setValue(trimmedValue);

    // Sanitize if enabled
    if (sanitizeOnChange) {
      const sanitized = allowHtml
        ? sanitizeHtml(trimmedValue)
        : sanitizeText(trimmedValue);
      setSafeValue(sanitized);
    } else {
      setSafeValue(trimmedValue);
    }
  }, [sanitizeOnChange, allowHtml, maxLength]);

  const reset = useCallback(() => {
    setValue(initialValue);
    setSafeValue(
      allowHtml ? sanitizeHtml(initialValue) : sanitizeText(initialValue)
    );
  }, [initialValue, allowHtml]);

  return {
    value,           // Raw input value
    safeValue,       // Sanitized value
    setValue,        // Set value directly
    handleChange,    // onChange handler
    reset,           // Reset to initial value
  };
};

export default useSafeInput;
