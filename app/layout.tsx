import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const titre = Fraunces({ subsets: ["latin"], variable: "--font-titre", display: "swap" });
const texte = DM_Sans({ subsets: ["latin"], variable: "--font-texte", display: "swap" });

const description =
  "Dépose ton relevé : Fantômes repère les prélèvements que tu paies sans t'en servir et te prépare les lettres pour les résilier.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Fantômes : débusque les abonnements que tu paies sans t'en servir",
  description,
  openGraph: {
    title: "Fantômes : débusque les abonnements que tu paies sans t'en servir",
    description,
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F6F1E7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`}>
      <body className="font-texte antialiased">
        {children}
        <footer className="mx-auto max-w-2xl px-5 pb-28 pt-10 text-sm text-encre/70 md:pb-10">
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="underline" href="/legal/mentions-legales">Mentions légales</Link>
            <Link className="underline" href="/legal/cgv">Conditions générales de vente</Link>
            <Link className="underline" href="/legal/confidentialite">Confidentialité</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
