import type { Metadata } from "next";
import { preload } from "react-dom";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mike Lambert — Projects",
  description:
    "Product engineering case studies: self-hosted software designed, built, and operated end-to-end by Mike Lambert.",
  icons: {
    icon: [
      { url: "/brand/ml-favicon.ico", sizes: "any" },
      { url: "/brand/ml-favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/brand/ml-favicon.ico",
    apple: "/brand/ml-apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preload("/fonts/inter-latin-var.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/space-grotesk-latin-var.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html lang="en">
      <body>
        {children}
        <script
          data-goatcounter="https://stats.waffle-cloud.com/count"
          async
          src="https://stats.waffle-cloud.com/count.js"
        />
      </body>
    </html>
  );
}
