import type { Metadata } from "next";
import Appel from "@/components/Appel";
import { aCompleter, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <section className="titre"><div className="cadre">
        <h1>Contact</h1>
        <p>Pour une demande de prix, le formulaire de devis est le plus rapide : il réunit les informations dont nous avons besoin.</p>
      </div></section>
      <section className="bande"><div className="cadre duo">
        <h2>Nos coordonnées</h2>
        <dl className="fiche">
          <div><dt>Téléphone</dt><dd>{site.telephone ? <a href={`tel:${site.telephone.replace(/\s/g, "")}`}>{site.telephone}</a> : aCompleter}</dd></div>
          <div><dt>WhatsApp</dt><dd>{site.whatsapp ? <a href={`https://wa.me/${site.whatsapp}`}>+{site.whatsapp}</a> : aCompleter}</dd></div>
          <div><dt>E-mail</dt><dd>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : aCompleter}</dd></div>
          <div><dt>Horaires</dt><dd>{site.horaires ?? aCompleter}</dd></div>
          <div><dt>Siège social</dt><dd>{site.adresse.join(", ")}</dd></div>
        </dl>
      </div></section>
      <Appel titre="Besoin d’un prix ?" />
    </>
  );
}
