import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";

const quicksand = localFont({
  src: [
    {
      path: "../public/fonts/quicksand.ttf",
      weight: "300 900",
      style: "normal",
    },
  ],
  variable: "--font-quicksand",
});


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Akhdaan",
  description: "AI Engineer & Machine Learning Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${quicksand.variable} ${quicksand.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
