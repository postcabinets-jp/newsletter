import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Newsletter | POSTCABINETS", template: "%s | Newsletter" },
  description: "Manage subscribers and draft newsletter campaigns. 購読者と配信原稿を管理するニュースレターアプリです。",
  openGraph: {
    title: "Newsletter",
    description: "Manage subscribers and draft newsletter campaigns. 購読者と配信原稿を管理するニュースレターアプリです。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
