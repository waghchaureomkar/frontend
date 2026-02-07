import { REGEX } from "@/utils/validation";
import * as yup from "yup";

// Sign In schema ---------------------------------------------------->>>>
// For login: Backend only requires password to be present (no complex validation)

export const signInSchema = yup.object().shape({
  username: yup
    .string()
    .required("Email id is required")
    .matches(REGEX?.emailId, "Please enter valid Email ID"),
  password: yup.string().required("Password is required"),
});

// Sign Up Home schema ---------------------------------------------------->>>>

export const signUpHomeSchema = yup.object().shape({
  email: yup
    .string()
    .required("Email ID is required")
    .matches(REGEX?.emailId, "Please enter valid Email ID"),
});

// Sign Up schema ---------------------------------------------------->>>>
// Matches backend validation: fullName, email, mobile, password, userType

export const signUpSchema = yup.object().shape({
  fullName: yup
    .string()
    .required("Full Name is required")
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name must not exceed 50 characters")
    .matches(/^[a-zA-Z\s]{2,50}$/, "Full name can only contain letters and spaces")
    .test(
      "no-trailing-or-leading-spaces",
      "Full Name must not start or end with a space",
      (value) => value === value?.trim()
    ),
  email: yup
    .string()
    .required("Email ID is required")
    .matches(REGEX?.emailId, "Please enter valid Email ID"),
  mobile: yup
    .string()
    .required("Mobile number is required")
    .matches(REGEX?.mobileNumber, "Please enter valid Mobile number"),
  password: yup
    .string()
    .required("Password is required")
    .matches(
      REGEX?.password,
      "Password must be 8-32 characters with at least one uppercase, one lowercase, one number, and one special character (@$!%*?&#)"
    ),
  userType: yup
    .string()
    .required("User type is required")
    .oneOf(["MERCHANT", "ADMIN"], "User type must be MERCHANT or ADMIN"),
});

// Company Sign Up schema (for business details) ---------------------------------------------------->>>>

export const companySignUpSchema = yup.object().shape({
  email: yup
    .string()
    .required("Email ID is required")
    .matches(REGEX?.emailId, "Please enter valid Email ID"),
  fullName: yup
    .string()
    .required("Full Name is required")
    .min(3, "Full name must be at least 3 characters")
    .max(65, "Full name must not exceed 65 characters")
    .matches(REGEX?.fullName, "Please enter valid Full Name")
    .test(
      "no-trailing-or-leading-spaces",
      "Full Name must not start or end with a space",
      (value) => value === value?.trim()
    ),
  mobileNum: yup
    .string()
    .required("Mobile number is required")
    .matches(REGEX?.mobileNumber, "Please enter valid Mobile number"),
  companyName: yup
    .string()
    .required("Company name is required")
    .max(72, "Company name must not exceed 72 characters")
    .matches(REGEX?.businessName, "Please enter valid Company name"),
  companyUrl: yup
    .string()
    .required("Company Url is required")
    .matches(REGEX?.websiteUrl, "Please enter valid Company Url"),
  businessCategory: yup.string().required("Business Category is required"),
});
