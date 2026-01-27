import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fotoa — Effortless dumps",
  description: "AI-curated photo dumps for your taste. Film-inspired. Instant export.",
  keywords: ["photo dump", "instagram", "film aesthetic", "ai curation", "photo editing"],
  authors: [{ name: "Fotoa" }],
  openGraph: {
    title: "Fotoa — Effortless dumps",
    description: "AI-curated photo dumps for your taste. Film-inspired. Instant export.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fotoa — Effortless dumps",
    description: "AI-curated photo dumps for your taste. Film-inspired. Instant export.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;500;600&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-black min-h-screen">
        {children}
      </body>
    </html>
  );
}
