"use client";
import LayoutPage from "@/components/layout/LayoutPage";
import AuthProtection from "@/components/AuthProtection/AuthProtection";
import brandWhite from "@/assets/images/SafexpayLogo.svg";

/**
 * Protected Routes Layout
 * Wraps all protected pages with authentication check and main layout
 * Author: Omkar Waghchaure
 */
export default function ProtectedLayout({ children }) {
  return (
    <AuthProtection>
      <LayoutPage
        sideBarProps={{
          brandLogo: brandWhite,
          brandName: "Safexpay",
        }}
      >
        {children}
      </LayoutPage>
    </AuthProtection>
  );
}
