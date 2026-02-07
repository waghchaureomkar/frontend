/**
 * Date Formatting Utilities
 */

import dayjs from "dayjs";

// Format date to DD/MM/YYYY
export const formatDate = (date) => {
  return dayjs(date).format("DD/MM/YYYY");
};

// Format date to DD MMM YYYY
export const formatDateWithMonth = (date) => {
  return dayjs(date).format("DD MMM YYYY");
};

// Format date to full format
export const formatDateFull = (date) => {
  return dayjs(date).format("DD MMMM YYYY");
};

// Format date time
export const formatDateTime = (date) => {
  return dayjs(date).format("DD/MM/YYYY HH:mm:ss");
};

// Format time only
export const formatTime = (date) => {
  return dayjs(date).format("HH:mm:ss");
};

// Get relative time (e.g., "2 hours ago")
export const getRelativeTime = (date) => {
  return dayjs(date).fromNow();
};
