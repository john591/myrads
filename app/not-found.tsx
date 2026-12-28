import Link from "next/link";

export default function PageIntrouvable() {
  return (
    <section className="titre"><div className="cadre">
      <h1>Page introuvable</h1>
      <p>Cette adresse n’existe pas ou a changé.</p>
      <Link className="bouton" href="/">Retour à l’accueil</Link>
    </div></section>
  );
}
