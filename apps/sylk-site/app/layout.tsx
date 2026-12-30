import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYLK Conseils",
  description:
    "Cabinet d'expertise comptable et de conseil stratégique. Nous accompagnons les dirigeants et entrepreneurs dans la gestion, la fiscalité et le développement de leur entreprise.",
  icons: { icon: "/favicon.webp", apple: "/favicon.webp" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geist.variable} ${playfair.variable}`}>
      <body className="antialiased font-sans flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
