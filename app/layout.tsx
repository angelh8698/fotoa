import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fotoa — Photo Aesthetic Analyzer",
  description: "Analyze your photo aesthetic and create mood boards",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
