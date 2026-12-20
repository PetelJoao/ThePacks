import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ThePacks - The Premier AI Prompt Marketplace",
  description: "Buy and sell high-quality AI prompts. Elevate your efficiency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={clsx(
          inter.variable,
          outfit.variable,
          "antialiased min-h-screen selections:bg-primary selection:text-white"
        )}
      >
        {children}
      </body>
    </html>
  );
}
