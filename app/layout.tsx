
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const title = "Christian Karim | Software Developer";
const description =
  "Portfolio of Christian Karim, software developer and U.S. Marine Corps veteran: projects built with React, Next.js and TypeScript.";

export const metadata: Metadata = {
  // The site's real address, so link previews can find the preview image (app/opengraph-image.png).
  // Vercel fills in VERCEL_PROJECT_PRODUCTION_URL with the live address; on my computer it's localhost.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title,
  description,
  // The card shown when the link is pasted into LinkedIn, iMessage, Slack, Discord...
  openGraph: { title, description, type: "website", siteName: "Christian Karim" },
  // X/Twitter: show the big picture card instead of a small square.
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceMono.variable} antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
