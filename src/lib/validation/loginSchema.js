import { REGEX } from "@/utils/validation";
import * as yup from "yup";

// Sign In schema ---------------------------------------------------->>>>

export const signInSchema = yup.object().shape({
  username: yup
    .string()
    .required("Email id is required")
    .matches(REGEX?.emailId, "Please enter valid Email ID"),
  password: yup
    .string()
    .required("Password is required")
    .min(12, "Password Must Contain 12 Characters")
    .max(30, "Password must not exceed 30 characters")
    .matches(/[A-Z]/, "Password must contain at least one capital letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one special character"
    )
    .matches(/^\S*$/, "Password must not contain spaces"),
});

// Sign Up Home schema ---------------------------------------------------->>>>

export const signUpHomeSchema = yup.object().shape({
  email: yup
    .string()
    .required("Email ID is required")
    .matches(REGEX?.emailId, "Please enter valid Email ID"),
});

// Sign Up schema ---------------------------------------------------->>>>

export const signUpSchema = yup.object().shape({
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
