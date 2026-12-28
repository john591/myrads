export type Demande = {
  nom: string;
  organisation: string;
  email: string;
  telephone: string;
  service: string;
  ville: string;
  message: string;
};

export type Erreurs = Partial<Record<keyof Demande, string>>;

const limites: Record<keyof Demande, number> = {
  nom: 120, organisation: 160, email: 200, telephone: 40, service: 80, ville: 120, message: 5000,
};

export function lireDemande(source: Record<string, unknown>): Demande {
  const lire = (cle: keyof Demande) => {
    const v = source[cle];
    return typeof v === "string" ? v.trim().slice(0, limites[cle]) : "";
  };
  return {
    nom: lire("nom"), organisation: lire("organisation"), email: lire("email"),
    telephone: lire("telephone"), service: lire("service"), ville: lire("ville"), message: lire("message"),
  };
}

export function verifierDemande(d: Demande): Erreurs {
  const e: Erreurs = {};
  if (!d.nom) e.nom = "Indiquez votre nom.";
  if (!d.email && !d.telephone) e.email = "Indiquez une adresse e-mail ou un téléphone.";
  else if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Cette adresse e-mail semble incomplète.";
  if (!d.message) e.message = "Décrivez votre besoin en quelques mots.";
  return e;
}
