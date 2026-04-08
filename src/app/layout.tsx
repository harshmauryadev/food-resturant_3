import type { Metadata } from "next";
import { Italiana, Inter } from "next/font/google";
import "./globals.css";

const italiana = Italiana({
  variable: "--font-heading",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bhaukali Bites | Luxury Restaurant & Dining",
  description: "Experience the finest dining with Bhaukali Bites, where taste meets luxury.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${italiana.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
