import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Salle de réunion | SYLK Conseils",
  description: "Interface de visioconférence sécurisée pour vos entretiens conseil.",
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.webp" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geist.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
