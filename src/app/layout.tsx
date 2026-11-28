import type { Metadata } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import "./globals.css";

// DM Sans, matching the reference
const sans = DM_Sans({ variable: "--font-sans-face", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = Geist_Mono({ variable: "--font-mono-face", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LAB Motor Group",
  description:
    "Sai Motor Works, Hunter Valley Smash Repairs and Deals on Wheelz. Three automotive businesses, one group.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <noscript>
          <style>{`[data-loader]{display:none!important}`}</style>
        </noscript>
        <SmoothScroll />
        <Loader />
        {children}
      </body>
    </html>
  );
}
