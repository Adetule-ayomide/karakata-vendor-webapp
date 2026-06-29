import type { Metadata } from "next";
import "./globals.css";

import { Montserrat } from "next/font/google";
import { StoreHydrator } from "@/components/StoreHydrator";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kara-Kata",
  description: "Your one place shop all",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <StoreHydrator />
        {children}
      </body>
    </html>
  );
}
