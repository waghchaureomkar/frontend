/**
 * Common Validation Functions
 */

// Regex patterns for form validation
export const REGEX = {
  fullName: /^([A-Z](?:[a-z]+)?)( [A-Z](?:[a-z]+)?){0,2}$/,
  mobileNumber: /^[6-9][0-9]{9}$/,
  emailId:
    /^(?=.{1,320}$)([a-zA-Z0-9.]{1,64})@(?=.{1,253}$)([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,})$/,
  aadharCard: /^[2-9]\d{11}$/,
  panCard: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
  gst: /^([0-3][0-9])([A-Z]{5}[0-9]{4}[A-Z]{1})([1-9A-Z]{1})Z([0-9A-Z]{1})$/,
  ifscCode: /^[A-Z]{4}0[A-Z0-9]{6}$/,
  businessName: /^(?!.*\s{2})(?!\s)(?!.*\s$)[A-Za-z0-9:;,.\/\- ]{1,72}$/,
  websiteUrl:
    /^((https?:\/\/)|www\.)((localhost)|((\d{1,3}\.){3}\d{1,3})|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(:\d{1,5})?(\/[^\s?#]*)?(\?[^\s#]*)?(\#[^\s]*)?$/,
  // Backend password regex: 8-32 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special char (@$!%*?&#)
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,32}$/,
};

// Email validation
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

// Phone number validation
export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(String(phone));
};

// Password validation (min 8 chars, at least one letter and one number)
export const validatePassword = (password) => {
  const re = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
  return re.test(password);
};

// Required field validation
export const validateRequired = (value) => {
  return value !== null && value !== undefined && value !== "";
};

// URL validation
export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
};

// Type checking utility
export const typeCheck = (input) => {
  const returnValue = Object.prototype.toString.call(input);
  const type = returnValue.substring(
    returnValue.indexOf(" ") + 1,
    returnValue.indexOf("]")
  );
  return type.toLowerCase();
};

// Validation utilities object for backward compatibility
const validationUtils = {
  typeCheck,
  validateEmail,
  validatePhone,
  validatePassword,
  validateRequired,
  validateURL,
};

export default validationUtils;
