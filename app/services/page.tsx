import type { Metadata } from "next";
import Link from "next/link";
import Appel from "@/components/Appel";
import { familles } from "@/lib/services";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <section className="titre"><div className="cadre">
        <h1>Nos services</h1>
        <p>Confiez-nous une seule prestation ou plusieurs à la fois.</p>
      </div></section>
      <section className="bande"><div className="cadre liste">
        {familles.map((f) => (
          <article key={f.slug}>
            <h2><Link href={`/services/${f.slug}`}>{f.nom}</Link></h2>
            <div>
              <p>{f.intro}</p>
              <ul>{f.prestations.map((p) => <li key={p.nom}>{p.nom}</li>)}</ul>
            </div>
          </article>
        ))}
      </div></section>
      <Appel titre="Un besoin qui touche plusieurs services ?" />
    </>
  );
}
