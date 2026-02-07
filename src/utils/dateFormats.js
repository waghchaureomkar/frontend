/**
 * Date Formatting Utilities
 * Using date-fns for better tree-shaking and performance
 */

import { format, formatDistanceToNow } from "date-fns";

// Format date to DD/MM/YYYY
export const formatDate = (date) => {
  return format(new Date(date), "dd/MM/yyyy");
};

// Format date to DD MMM YYYY
export const formatDateWithMonth = (date) => {
  return format(new Date(date), "dd MMM yyyy");
};

// Format date to full format
export const formatDateFull = (date) => {
  return format(new Date(date), "dd MMMM yyyy");
};

// Format date time
export const formatDateTime = (date) => {
  return format(new Date(date), "dd/MM/yyyy HH:mm:ss");
};

// Format time only
export const formatTime = (date) => {
  return format(new Date(date), "HH:mm:ss");
};

// Get relative time (e.g., "2 hours ago")
export const getRelativeTime = (date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};
