import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vutukuriruthwik25-byte.github.io/shipyard/"),
  title: { default: "ShipYard - Gear for Makers", template: "%s | ShipYard" },
  description: "A polished catalog for gear that keeps up with you.",
  openGraph: { siteName: "ShipYard", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
