import type { Metadata } from "next";
import Appel from "@/components/Appel";
import { aCompleter, site } from "@/lib/site";

export const metadata: Metadata = { title: "À propos" };

export default function APropos() {
  const fiche = [
    ["Dénomination", `${site.nom} ${site.forme}`],
    ["Création", "Octobre 2026"],
    ["Siège social", site.adresse.join(", ")],
    ["Capital social", site.capital],
    ["RCCM", site.rccm ?? aCompleter],
  ];
  return (
    <>
      <section className="titre"><div className="cadre">
        <h1>À propos de Myriads</h1>
        <p>Une société congolaise de services aux organisations, installée à la Gombe, à Kinshasa.</p>
      </div></section>
      <section className="bande"><div className="cadre duo">
        <h2>Pourquoi réunir ces services</h2>
        <div>
          <p>Faire fonctionner un bureau demande des achats, du matériel, un réseau qui marche, des locaux propres et une paie à jour. Ces tâches passent souvent par autant de prestataires différents.</p>
          <p>Myriads Trading Services a été créée en 2026 pour les réunir chez un même partenaire, au service des entreprises, des institutions et des ONG.</p>
          <p>Les activités soumises à autorisation ne sont proposées qu’une fois les agréments obtenus.</p>
        </div>
      </div></section>
      <section className="bande marine"><div className="cadre duo">
        <h2>Fiche de la société</h2>
        <dl className="fiche">{fiche.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div></section>
      <Appel titre="Travaillons ensemble" />
    </>
  );
}
