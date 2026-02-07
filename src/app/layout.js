import "@/assets/styles/main.scss";
import { Providers } from "@/components/Providers/Providers";

export const metadata = {
  title: "Frontend App",
  description: "Next.js 16 Frontend Application",
  keywords: "Next.js, React, Frontend, Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
