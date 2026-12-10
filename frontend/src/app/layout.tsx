import type { Metadata } from "next";
import { Poppins, Figtree } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Phénix — Financeurs",
  description:
    "Outil de recherche de financeurs et d'aide à la création de dossiers pour l'association Phénix.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${poppins.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
