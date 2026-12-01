import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NEXORA | Warm & Modern Interior Design Studio",
    template: "%s | NEXORA",
  },
  description:
    "NEXORA is an interior design studio in Andheri, Mumbai crafting warm, modern spaces that feel like home.",
  openGraph: {
    title: "NEXORA | Warm & Modern Interior Design Studio",
    description:
      "Let's create something warm together. Explore modern, cozy interior design by NEXORA.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
