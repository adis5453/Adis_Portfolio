import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppPreloader } from "@/components/ui/app-preloader";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Aditya Singh | Full Stack Developer",
  description: "Building scalable web applications with React, Node.js & Spring Boot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppPreloader>
          {children}
        </AppPreloader>
        <Toaster />
      </body>
    </html>
  );
}
