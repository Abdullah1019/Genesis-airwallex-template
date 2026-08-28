import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurora Solutions – Custom physical goods & IT Services",
  description:
    "Aurora Trading Limited connects businesses with verified manufacturers worldwide. We source, quality control, and deliver physical goods with reliable logistics and competitive pricing. Registered in Pakistan.",
  keywords: [
    "physical goods",
    "international trade",
    "supply chain management",
    "logistics",
    "sourcing",
    "Aurora",
    "product sourcing",
    "B2B Trading",
  ],
  authors: [{ name: "Aurora Solutions Limited" }],
  openGraph: {
    title: "Aurora Solutions – Custom physical goods & IT Services",
    description:
      "Professional physical goods, logistics, and sourcing services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
