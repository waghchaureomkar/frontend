'use client';

/**
 * ProtectedRoute Component
 * Client-side route protection with role-based access control
 */

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter, usePathname } from 'next/navigation';
import MDBox from '@/components/MDBox';
import MDTypography from '@/components/MDTypography';

export default function ProtectedRoute({
  children,
  requiredRole = null,
  redirectTo = '/login',
  fallback = null,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user } = useSelector((state) => state.login);

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated) {
      // Save current path for redirect after login
      const redirectPath = `${redirectTo}?redirect=${encodeURIComponent(pathname)}`;
      router.push(redirectPath);
      return;
    }

    // Check role-based access
    if (requiredRole && user?.role !== requiredRole) {
      router.push('/unauthorized');
    }
  }, [isAuthenticated, user, requiredRole, router, redirectTo, pathname]);

  // Show loading/fallback while checking
  if (!isAuthenticated) {
    return fallback || (
      <MDBox
        display="flex"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
      >
        <MDTypography variant="h6" color="text">
          Checking authentication...
        </MDTypography>
      </MDBox>
    );
  }

  // Show unauthorized if role doesn't match
  if (requiredRole && user?.role !== requiredRole) {
    return (
      <MDBox
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
        p={4}
      >
        <MDTypography variant="h3" color="error" mb={2}>
          Access Denied
        </MDTypography>
        <MDTypography variant="body1" color="text">
          You don't have permission to access this page.
        </MDTypography>
      </MDBox>
    );
  }

  // User is authenticated and has required role
  return children;
}
