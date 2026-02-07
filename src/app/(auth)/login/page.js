"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUserDetails } from "@/store/slice/login";
import LoginPage from "./LoginPage";

/**
 * Login Container Component
 * Handles direct password-based login with backend
 */
function Login() {
  // states variables --- Omkar Waghchaure ---------------------------------------------->>>
  const router = useRouter();
  const dispatch = useDispatch();
  const [isOtp, setIsOtp] = useState(false);
  const [data, setData] = useState({});

  // Handle successful login response from backend
  const handleLoginSuccess = (response) => {
    // Backend returns: { user: {...}, accessToken: "..." }
    const { user, accessToken } = response;

    // Store user details in Redux
    dispatch(setUserDetails({ userDetails: user }));

    // Store token in localStorage (SSR safe)
    if (typeof window !== "undefined") {
      localStorage.setItem("token", accessToken);
    }

    // Navigate to dashboard
    router.push("/dashboard");
  };

  // UI Parts ---------------------------------------------------------------->>>
  return (
    <LoginPage
      setIsOtp={setIsOtp}
      setData={setData}
      onLoginSuccess={handleLoginSuccess}
    />
  );
}

export default Login;
