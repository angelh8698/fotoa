import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fotoa — AI Mood Board Generator",
  description: "Create beautiful mood boards from your Instagram aesthetic",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
