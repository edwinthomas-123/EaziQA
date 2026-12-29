import type { Metadata } from "next";
import "./globals.css";
import { GlobalShopDock } from "@/components/GlobalShopDock";

export const metadata: Metadata = {
  title: "EaziQA (Creative Doctor) — Offline Print & Poster Pre-Flight QA",
  description: "EaziBusiness Ecosystem • English & Malayalam Typo, Date & Readability Doctor",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#E3EBF0] text-[#0B5374] antialiased">{children}
        <GlobalShopDock /></body>
    </html>
  );
}
