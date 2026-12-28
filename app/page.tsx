import Link from "next/link";
import Appel from "@/components/Appel";
import Batiment from "@/components/Batiment";
import { familles } from "@/lib/services";

const etapes = [
  ["Vous décrivez votre besoin", "Le service, le lieu et les dates suffisent pour commencer."],
  ["Nous précisons la demande", "Nous posons les questions utiles et visitons le site si nécessaire."],
  ["Vous recevez un devis écrit", "Il détaille ce qui est compris, le prix et le calendrier."],
  ["Nous réalisons la prestation", "Le travail commence après votre accord."],
];

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <div className="texte">
          <h1>Un seul partenaire pour vos bureaux, vos équipements et vos achats en RDC</h1>
          <p>Myriads fournit des services aux entreprises, aux institutions et aux ONG : administration du personnel, achats, nettoyage et informatique.</p>
          <div className="actions">
            <Link className="bouton" href="/devis">Demander un devis</Link>
            <Link className="lien clair" href="/services">Voir les services</Link>
          </div>
        </div>
        <Batiment />
      </section>

      <section className="bande">
        <div className="cadre">
          <h2>Ce que nous prenons en charge</h2>
          <ul className="familles">
            {familles.map((f) => (
              <li key={f.slug}>
                <h3><Link href={`/services/${f.slug}`}>{f.nom}</Link></h3>
                <p>{f.resume}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bande marine">
        <div className="cadre">
          <h2>De votre demande à la prestation</h2>
          <ol className="etapes">
            {etapes.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="bande">
        <div className="cadre duo">
          <h2>Pour les organisations qui travaillent en RDC</h2>
          <div>
            <p>Entreprises, institutions publiques, ONG et organismes internationaux n’ont ni les mêmes procédures ni les mêmes contraintes. Nous adaptons la prestation et les documents à chacun.</p>
            <Link className="lien" href="/clients">Voir les besoins par type de client</Link>
          </div>
        </div>
      </section>

      <Appel titre="Parlez-nous de votre besoin" />
    </>
  );
}
