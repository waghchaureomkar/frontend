"use client";
import { useSelector } from "react-redux";
import MDBox from "@/components/MDBox";
import MDTypography from "@/components/MDTypography";
import { Card } from "@mui/material";

/**
 * Dashboard Page
 * Main landing page after login
 * Author: Omkar Waghchaure
 */
export default function DashboardPage() {
  const userDetails = useSelector((state) => state?.login?.userDetails);

  return (
    <MDBox>
      <MDTypography variant="h4" fontWeight="bold" mb={3}>
        Dashboard
      </MDTypography>

      <Card sx={{ padding: 3 }}>
        <MDTypography variant="h6" mb={2}>
          Welcome back, {userDetails?.fullName || "User"}!
        </MDTypography>

        <MDTypography variant="body2" color="text">
          Email: {userDetails?.email}
        </MDTypography>

        <MDTypography variant="body2" color="text">
          User Type: {userDetails?.userType}
        </MDTypography>

        <MDTypography variant="body2" color="text" mt={2}>
          User ID: {userDetails?.userId}
        </MDTypography>
      </Card>
    </MDBox>
  );
}
