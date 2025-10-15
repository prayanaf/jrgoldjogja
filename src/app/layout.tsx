import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const ibmPlex = IBM_Plex_Sans({ variable: "--font-ibm-plex" });

export const metadata: Metadata = {
  icons: {
    icon: "/jrgold-logo.jpeg",
  },
  title: "JR Gold",
  description: "Jual Beli Emas Harga Terbaik di Yogyakarta",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-foreground bg-primary`}
      >
        <Navbar />
        <main className="bg-primary">{children}</main>
      </body>
    </html>
  );
}
