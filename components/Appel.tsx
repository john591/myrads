import Link from "next/link";

export default function Appel({ titre, service }: { titre: string; service?: string }) {
  return (
    <section className="bande or">
      <div className="cadre appel">
        <h2>{titre}</h2>
        <Link className="bouton sombre" href={service ? `/devis?service=${service}` : "/devis"}>Demander un devis</Link>
      </div>
    </section>
  );
}
