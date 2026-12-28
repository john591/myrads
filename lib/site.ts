/** Informations de la société. `null` = pas encore connu ; le site affiche alors « à compléter ». */
export const site = {
  nom: "Myriads Trading Services",
  forme: "SARL",
  adresse: ["57, avenue de la Justice", "Quartier des Cliniques, Gombe", "Kinshasa, RDC"],
  capital: "2 000 USD",
  rccm: null as string | null,
  telephone: null as string | null,
  /** Format international sans « + », par exemple 243XXXXXXXXX */
  whatsapp: null as string | null,
  email: null as string | null,
  horaires: null as string | null,
  /** Passer à true au lancement : autorise les moteurs de recherche à indexer le site. */
  enLigne: false,
};

export const aCompleter = "à compléter";
