import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Problem Institute — Global Problem Evaluation",
  description:
    "An independent research organization evaluating real-world problems through structured multi-dimensional analysis. Helping governments, researchers, and institutions identify where meaningful change begins.",
  keywords: ["problem evaluation", "research", "impact analysis", "policy", "global challenges"],
  openGraph: {
    title: "The Problem Institute",
    description: "Every great solution begins with understanding the right problem.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
