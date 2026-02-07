import "@/assets/styles/main.scss";
import { Providers } from "@/components/Providers/Providers";
import ErrorBoundary from "@/components/ErrorBoundary";

export const metadata = {
  title: "Frontend App",
  description: "Next.js 16 Frontend Application",
  keywords: "Next.js, React, Frontend, Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ErrorBoundary>
          <Providers>
            {children}
          </Providers>
        </ErrorBoundary>
      </body>
    </html>
  );
}
