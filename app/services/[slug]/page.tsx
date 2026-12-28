import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Appel from "@/components/Appel";
import { familles } from "@/lib/services";

type Props = PageProps<"/services/[slug]">;

/** Pages entièrement statiques : un service inconnu ou masqué renvoie une vraie erreur 404. */
export const ensureStatic = "navigation";
export const generateStaticParams = () => familles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const f = familles.find((x) => x.slug === slug);
  return { title: f?.nom, description: f?.resume };
}

export default async function Service({ params }: Props) {
  const { slug } = await params;
  const f = familles.find((x) => x.slug === slug);
  if (!f) notFound();
  return (
    <>
      <section className="titre"><div className="cadre">
        <Link className="retour" href="/services">Tous les services</Link>
        <h1>{f.nom}</h1>
        <p>{f.intro}</p>
      </div></section>
      <section className="bande"><div className="cadre liste">
        {f.prestations.map((p) => (
          <article key={p.nom}>
            <h2>{p.nom}</h2>
            <div><p>{p.texte}</p><ul>{p.exemples.map((e) => <li key={e}>{e}</li>)}</ul></div>
          </article>
        ))}
      </div></section>
      <section className="bande marine"><div className="cadre duo">
        <h2>À préciser dans votre demande</h2>
        <ul className="points">{f.aPreciser.map((a) => <li key={a}>{a}</li>)}</ul>
      </div></section>
      <Appel titre="Recevoir un devis pour ce service" service={f.slug} />
    </>
  );
}
