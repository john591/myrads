import type { Metadata } from "next";
import Appel from "@/components/Appel";

export const metadata: Metadata = { title: "Nos clients" };

const types = [
  ["Entreprises", "Vous voulez vous concentrer sur votre métier et confier le reste.", ["Paie et dossiers du personnel", "Entretien des bureaux et des entrepôts", "Assistance informatique"]],
  ["Institutions publiques", "Vous devez équiper et entretenir des locaux en gardant une trace de chaque dépense.", ["Achat d'équipements avec comparaison des cotations", "Entretien des bâtiments", "Réseaux et sauvegarde des données"]],
  ["ONG et projets", "Votre équipe est réduite, votre calendrier est serré et vos achats doivent être documentés.", ["Location de matériel pour la durée du projet", "Achats locaux et importations", "Gestion administrative du personnel"]],
  ["Organismes internationaux", "Vous installez ou faites fonctionner un bureau à Kinshasa.", ["Équipement complet des bureaux", "Administration du personnel national et expatrié", "Maintenance informatique externalisée"]],
] as const;

export default function Clients() {
  return (
    <>
      <section className="titre"><div className="cadre">
        <h1>Nos clients</h1>
        <p>Les organisations auxquelles nos services s’adressent, et ce que nous pouvons faire pour elles.</p>
      </div></section>
      <section className="bande"><div className="cadre liste">
        {types.map(([nom, contexte, besoins]) => (
          <article key={nom}>
            <h2>{nom}</h2>
            <div><p>{contexte}</p><ul>{besoins.map((b) => <li key={b}>{b}</li>)}</ul></div>
          </article>
        ))}
      </div></section>
      <Appel titre="Votre organisation a un besoin précis ?" />
    </>
  );
}
