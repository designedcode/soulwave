import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Allura } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-allura",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Soul Wave India — Tarot, Healing & Spiritual Guidance",
  description:
    "A high-end wellness sanctuary where therapy, intuition, tarot, and healing coexist beautifully. Free readings — no sign-up required.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable} ${allura.variable}`}>
      <body className="sanctuary-bg min-h-screen antialiased font-[family-name:var(--font-body)]">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
