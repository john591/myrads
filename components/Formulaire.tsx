"use client";

import { useState, type FormEvent } from "react";
import { lireDemande, verifierDemande, type Erreurs } from "@/lib/devis";

type Etat = { type: "repos" | "envoi" | "recu" } | { type: "echec"; message: string };

export default function Formulaire({ services, choisi }: { services: { slug: string; nom: string }[]; choisi: string }) {
  const [etat, setEtat] = useState<Etat>({ type: "repos" });
  const [erreurs, setErreurs] = useState<Erreurs>({});

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const donnees = Object.fromEntries(new FormData(form));
    const err = verifierDemande(lireDemande(donnees));
    setErreurs(err);
    const premier = Object.keys(err)[0];
    if (premier) {
      form.querySelector<HTMLElement>(`[name="${premier}"]`)?.focus();
      return;
    }
    setEtat({ type: "envoi" });
    try {
      const r = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donnees),
      });
      if (r.ok) {
        form.reset();
        setEtat({ type: "recu" });
        return;
      }
      const rep = await r.json().catch(() => ({}));
      if (rep.erreurs) setErreurs(rep.erreurs);
      setEtat({ type: "echec", message: rep.message ?? "Vérifiez les champs signalés." });
    } catch {
      setEtat({ type: "echec", message: "Connexion impossible. Vérifiez votre réseau et réessayez." });
    }
  }

  const aide = (cle: keyof Erreurs) =>
    erreurs[cle] ? { "aria-invalid": true, "aria-describedby": `${cle}-erreur` } : {};
  const erreur = (cle: keyof Erreurs) =>
    erreurs[cle] && <span className="erreur" id={`${cle}-erreur`}>{erreurs[cle]}</span>;

  return (
    <form className="formulaire" onSubmit={envoyer} noValidate>
      <label htmlFor="service">Service concerné
        <select id="service" name="service" defaultValue={choisi}>
          <option value="">Je ne sais pas encore</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.nom}</option>)}
        </select>
      </label>
      <label htmlFor="ville">Ville ou site
        <input id="ville" name="ville" maxLength={120} autoComplete="address-level2" />
      </label>
      <label htmlFor="message" className="large">Votre besoin
        <textarea id="message" name="message" rows={6} maxLength={5000} {...aide("message")} />
        {erreur("message")}
      </label>
      <label htmlFor="nom">Nom
        <input id="nom" name="nom" maxLength={120} autoComplete="name" {...aide("nom")} />
        {erreur("nom")}
      </label>
      <label htmlFor="organisation">Organisation (facultatif)
        <input id="organisation" name="organisation" maxLength={160} autoComplete="organization" />
      </label>
      <label htmlFor="email">E-mail
        <input id="email" name="email" type="email" maxLength={200} autoComplete="email" {...aide("email")} />
        {erreur("email")}
      </label>
      <label htmlFor="telephone">Téléphone
        <input id="telephone" name="telephone" type="tel" maxLength={40} autoComplete="tel" />
      </label>
      <div className="piege" aria-hidden="true">
        <label htmlFor="site_web">Ne pas remplir<input id="site_web" name="site_web" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="large envoi">
        <button className="bouton" disabled={etat.type === "envoi"}>
          {etat.type === "envoi" ? "Envoi en cours…" : "Envoyer la demande"}
        </button>
        <p>Une adresse e-mail ou un téléphone suffit. Vos coordonnées servent uniquement à répondre à cette demande.</p>
      </div>
      <p className="large statut" role="status">
        {etat.type === "recu" && "Votre demande a bien été envoyée."}
        {etat.type === "echec" && etat.message}
      </p>
    </form>
  );
}
