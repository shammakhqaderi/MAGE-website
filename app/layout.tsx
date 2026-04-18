import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: `${site.name} | ${site.legalName}`,
  description:
    "Modern corporate website for MAGE, a Saudi contracting, construction, and engineering company based in Abqaiq.",
  keywords: [
    "MAGE",
    "Mohammed Al Qurman",
    "Saudi Arabia contracting",
    "construction",
    "engineering",
    "Abqaiq"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
