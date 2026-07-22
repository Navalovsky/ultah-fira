import type { Metadata } from "next";
import { Fraunces, Work_Sans, Caveat } from "next/font/google";
import "./globals.css";
import config from "@/lib/config";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-worksans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Untukmu ${config.partnerName} 🌙`,
  description: "Sebuah kejutan kecil untuk hari spesialmu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${fraunces.variable} ${workSans.variable} ${caveat.variable} font-body bg-dusk-900 text-cream antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
