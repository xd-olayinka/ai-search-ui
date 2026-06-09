import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { DevIndicatorShortcut } from "@/components/DevIndicatorShortcut";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meridian Search",
  description: "AI-powered research intelligence",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full font-sans antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <DevIndicatorShortcut />
      </body>
    </html>
  );
}
