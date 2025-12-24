import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bilimdon: Digital Discovery Center",
  description: "Interactive educational portal on Hearing Health, Ocean Exploration, and Plastic Pollution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased text-gray-900 dark:text-gray-100 bg-white dark:bg-navy`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
