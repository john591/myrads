import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Entete from "@/components/Entete";
import Pied from "@/components/Pied";
import { site } from "@/lib/site";

const police = Montserrat({ subsets: ["latin", "latin-ext"], variable: "--police" });

export const metadata: Metadata = {
  title: { default: "Myriads Trading Services, services aux entreprises à Kinshasa", template: "%s | Myriads Trading Services" },
  description: "Administration du personnel, achats et équipements, nettoyage et informatique pour les entreprises, institutions et ONG en RDC.",
  robots: { index: site.enLigne, follow: site.enLigne },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={police.variable}>
      <body>
        <a className="evitement" href="#contenu">Aller au contenu</a>
        <Entete />
        <main id="contenu">{children}</main>
        <Pied />
      </body>
    </html>
  );
}
