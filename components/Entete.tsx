"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const liens = [
  ["/services", "Services"],
  ["/clients", "Nos clients"],
  ["/a-propos", "À propos"],
  ["/contact", "Contact"],
] as const;

export default function Entete() {
  const chemin = usePathname();
  return (
    <header className="entete">
      <div className="cadre">
        <Link href="/" className="marque" aria-label="Myriads Trading Services, accueil">
          <Image className="logo" src="/logo/myriads_horizontal_couleur.svg" alt="" width={300} height={78} loading="eager" unoptimized />
          {/* Petits écrans : le logo complet ne descend pas sous 300 px, l'emblème accompagne donc le nom. */}
          <span className="compact">
            <Image src="/logo/myriads_embleme_couleur.svg" alt="" width={40} height={40} loading="eager" unoptimized />
            <span>Myriads <small>Trading Services</small></span>
          </span>
        </Link>
        <nav aria-label="Navigation principale">
          {liens.map(([href, nom]) => (
            <Link key={href} href={href} aria-current={chemin.startsWith(href) ? "page" : undefined}>{nom}</Link>
          ))}
        </nav>
        <Link href="/devis" className="bouton">Demander un devis</Link>
      </div>
    </header>
  );
}
