"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { getAuthToken } from "@/utils/cookies";

/**
 * Auth Protection Component
 * Protects routes from unauthorized access
 * Author: Omkar Waghchaure
 */
const AuthProtection = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const userDetails = useSelector((state) => state?.login?.userDetails);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      // Check if user is authenticated (check cookie first, then localStorage as fallback)
      const cookieToken = getAuthToken();
      const localToken =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;
      const token = cookieToken || localToken;

      // If no token, redirect to login immediately
      if (!token) {
        router.replace("/login");
        return;
      }

      // If token exists but no user details yet, wait a bit for Redux to load
      if (!userDetails) {
        // Give Redux 100ms to load from persist
        setTimeout(() => {
          const stillNoUser = !userDetails;
          if (stillNoUser) {
            router.replace("/login");
          } else {
            setIsChecking(false);
          }
        }, 100);
      } else {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [userDetails, router, pathname]);

  // Check for token (cookie first, then localStorage)
  const cookieToken = getAuthToken();
  const localToken =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const token = cookieToken || localToken;

  // Show nothing while checking auth (prevents flash of protected content)
  if (isChecking || !token || !userDetails) {
    return null;
  }

  // Render protected content
  return <>{children}</>;
};

export default AuthProtection;
