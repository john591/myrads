import Image from "next/image";
import Link from "next/link";
import { aCompleter, site } from "@/lib/site";
import { familles } from "@/lib/services";

export default function Pied() {
  return (
    <footer className="pied">
      <div className="cadre colonnes">
        <div>
          <Image className="logo" src="/logo/myriads_horizontal_inverse.svg" alt="Myriads Trading Services" width={300} height={79} unoptimized />
          <address>{site.adresse.map((l) => <span key={l}>{l}<br /></span>)}</address>
        </div>
        <nav aria-label="Services">
          {familles.map((f) => <Link key={f.slug} href={`/services/${f.slug}`}>{f.nom}</Link>)}
        </nav>
        <nav aria-label="Société">
          <Link href="/clients">Nos clients</Link>
          <Link href="/a-propos">À propos</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/devis">Demander un devis</Link>
        </nav>
      </div>
      <p className="cadre legal">
        {site.nom} {site.forme}, société à responsabilité limitée au capital de {site.capital}. RCCM : {site.rccm ?? aCompleter}.
      </p>
      {site.whatsapp && <a className="whatsapp" href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a>}
    </footer>
  );
}
