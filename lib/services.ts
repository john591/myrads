/**
 * Les activités viennent de l'article 3 des statuts.
 * `publie: false` masque une prestation partout sur le site. Les statuts réservent les
 * activités réglementées à l'obtention des autorisations : ne passer à true qu'ensuite.
 */
export type Prestation = {
  nom: string;
  texte: string;
  exemples: string[];
  publie: boolean;
};

export type Famille = {
  slug: string;
  nom: string;
  resume: string;
  intro: string;
  prestations: Prestation[];
  aPreciser: string[];
};

const toutes: Famille[] = [
  {
    slug: "administration-du-personnel",
    nom: "Administration du personnel",
    resume: "Paie, contrats, congés et absences, tenus à jour pour vous.",
    intro:
      "Vous gardez la direction de vos équipes. Nous prenons en charge le travail administratif qui les accompagne, pour le personnel national comme expatrié.",
    prestations: [
      {
        nom: "Paie et dossiers du personnel",
        texte: "La gestion courante de vos salariés, dans le respect du droit du travail congolais.",
        exemples: ["Gestion de la paie", "Suivi des contrats", "Congés et absences", "Évaluation des performances"],
        publie: true,
      },
      {
        nom: "Recrutement et mise à disposition",
        texte: "La recherche, la sélection et la gestion de personnel temporaire ou permanent.",
        exemples: ["Recrutement et sélection", "Personnel temporaire", "Externalisation des fonctions RH"],
        publie: false, // agrément du ministère de l'Emploi à confirmer
      },
    ],
    aPreciser: ["Le nombre de salariés concernés", "Les tâches à nous confier", "La date de début souhaitée"],
  },
  {
    slug: "achats-et-equipements",
    nom: "Achats et équipements",
    resume: "Recherche de fournisseurs, achat, importation et location de matériel.",
    intro:
      "Nous cherchons les fournisseurs, comparons les offres et suivons la commande jusqu'à la livraison. Le matériel peut être acheté ou loué.",
    prestations: [
      {
        nom: "Achats et approvisionnement",
        texte: "Un interlocuteur pour vos achats locaux et vos importations.",
        exemples: ["Recherche et qualification de fournisseurs", "Comparaison des cotations", "Suivi des commandes", "Contrôle de qualité et gestion des stocks"],
        publie: true,
      },
      {
        nom: "Vente et location d'équipements",
        texte: "Du matériel pour vos bureaux, vos réunions et vos chantiers, avec son entretien et son remplacement.",
        exemples: ["Informatique et bureau", "Conférence", "Chantier et manutention", "Production d'énergie", "Protection individuelle"],
        publie: true,
      },
      {
        nom: "Commerce général",
        texte: "L'importation, l'exportation et la distribution de biens et de produits divers.",
        exemples: ["Import et export", "Représentation commerciale", "Distribution"],
        publie: true,
      },
      {
        nom: "Transport et logistique",
        texte: "Le transport de personnes et de marchandises, la location de véhicules et la gestion d'entrepôts.",
        exemples: ["Transport et livraison", "Location avec ou sans chauffeur", "Gestion de flotte", "Missions de terrain"],
        publie: false, // autorisations de transport à confirmer
      },
    ],
    aPreciser: ["Le matériel ou les produits recherchés", "Les quantités", "Achat ou location, et pour quelle durée", "Le lieu de livraison"],
  },
  {
    slug: "nettoyage-et-entretien",
    nom: "Nettoyage et entretien",
    resume: "Bureaux, résidences, entrepôts et sites industriels.",
    intro:
      "Un entretien régulier ou une intervention ponctuelle, avec les produits et le matériel nécessaires.",
    prestations: [
      {
        nom: "Entretien régulier",
        texte: "Le nettoyage courant de vos locaux et de vos espaces communs.",
        exemples: ["Bureaux et bâtiments", "Résidences", "Entrepôts et sites industriels", "Espaces communs"],
        publie: true,
      },
      {
        nom: "Interventions ponctuelles",
        texte: "Pour une remise en état, une livraison de chantier ou un besoin précis.",
        exemples: ["Nettoyage après travaux", "Vitres", "Désinfection", "Fourniture de produits et de matériel"],
        publie: true,
      },
      {
        nom: "Construction et rénovation",
        texte: "La construction, la réhabilitation et l'aménagement de bâtiments et d'ouvrages.",
        exemples: ["Réhabilitation", "Second œuvre", "Coordination de chantiers"],
        publie: false, // agréments de construction à confirmer
      },
    ],
    aPreciser: ["Le type de locaux et leur surface", "La fréquence souhaitée", "Les horaires d'accès au site"],
  },
  {
    slug: "informatique",
    nom: "Informatique",
    resume: "Assistance, réseaux, sauvegarde et sécurité de vos données.",
    intro:
      "Nous installons, dépannons et entretenons le matériel et les réseaux dont vos équipes se servent chaque jour.",
    prestations: [
      {
        nom: "Assistance et maintenance",
        texte: "Une aide pour vos utilisateurs et un suivi de votre parc.",
        exemples: ["Helpdesk", "Réparation de matériel", "Installation de logiciels", "Gestion des utilisateurs"],
        publie: true,
      },
      {
        nom: "Réseaux et serveurs",
        texte: "La conception, l'installation et l'entretien de votre infrastructure.",
        exemples: ["Réseaux et Wi-Fi", "Serveurs", "Solutions cloud"],
        publie: true,
      },
      {
        nom: "Protection des données",
        texte: "Des mesures pour éviter les pertes et les accès non autorisés.",
        exemples: ["Cybersécurité", "Sauvegarde", "Gestion de données"],
        publie: true,
      },
    ],
    aPreciser: ["Le nombre de postes et de sites", "Le matériel déjà en place", "Le problème à résoudre ou le projet"],
  },
  {
    slug: "securite-et-gardiennage",
    nom: "Sécurité et gardiennage",
    resume: "Surveillance et protection de vos sites, bureaux et résidences.",
    intro: "Des équipes encadrées pour contrôler les accès, surveiller vos sites et rendre compte des incidents.",
    prestations: [
      {
        nom: "Gardiennage et sécurité électronique",
        texte: "La protection des sites, dans les limites des autorisations obtenues.",
        exemples: ["Contrôle des accès", "Patrouilles", "Gestion des visiteurs", "Vidéosurveillance"],
        publie: false, // autorisation du ministère de l'Intérieur à confirmer
      },
    ],
    aPreciser: ["Le type de site", "Les horaires à couvrir", "Le nombre d'accès"],
  },
  {
    slug: "etudes-environnementales-et-sociales",
    nom: "Études environnementales et sociales",
    resume: "Études d'impact, plans de gestion et suivi de vos projets.",
    intro: "Des études pour mesurer les effets d'un projet et prévoir les mesures qui les limitent.",
    prestations: [
      {
        nom: "Études d'impact et suivi",
        texte: "La préparation des études et des plans demandés pour un projet.",
        exemples: ["Études d'impact (ÉIES)", "Plans de gestion (PGES)", "Consultation des parties prenantes", "Suivi environnemental"],
        publie: false, // agrément de bureau d'études environnementales à confirmer
      },
    ],
    aPreciser: ["La nature du projet", "Son emplacement", "Le stade d'avancement"],
  },
];

/** Familles visibles : celles qui ont au moins une prestation publiée. */
export const familles: Famille[] = toutes
  .map((f) => ({ ...f, prestations: f.prestations.filter((p) => p.publie) }))
  .filter((f) => f.prestations.length > 0);
