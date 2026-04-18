import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "optional",
});

export const metadata: Metadata = {
  title: "The Mindful Ledger",
  description: "Personal meal and macro log",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${manrope.variable}`}>
      <body className="min-h-screen bg-surface pb-32 text-on-surface antialiased md:pb-0">
        {children}
      </body>
    </html>
  );
}
