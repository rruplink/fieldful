import type { Metadata } from "next";
import { Nunito, Short_Stack } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const shortStack = Short_Stack({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: "400"
});

export const metadata: Metadata = {
  title: "Gratitude Garden",
  description: "A gentle gratitude social app where each post plants a flower."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${shortStack.variable}`}>{children}</body>
    </html>
  );
}
