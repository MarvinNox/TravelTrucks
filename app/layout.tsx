import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";
import { Toaster } from "@/components/ui/sonner";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Travel Trucks",
  description: "A Simple app to search camper for your travels!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${interFont.variable} antialiased h-full flex flex-col m-0`}
      >
        <TanStackProvider>
          <Header />
          {children}
          <Footer />
          <Toaster />
        </TanStackProvider>
      </body>
    </html>
  );
}
