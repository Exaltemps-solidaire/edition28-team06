export type Financeur = {
  id: string;
  nom: string;
  etoiles: number;
  siteWeb: string;
  fenetre: string;
  montant: string;
  criteres: string[];
  pieces: string[];
};

export const FINANCEURS_EXEMPLE: Financeur[] = [
  {
    id: "fondation-de-france",
    nom: "Fondation de France",
    etoiles: 3,
    siteWeb: "https://www.fondationdefrance.org",
    fenetre: "Prochaine fenêtre de dépôt : janvier 2027",
    montant: "Montant indicatif : jusqu'à 10 000 €",
    criteres: [
      "Association d'intérêt général",
      "Projet en faveur de personnes en situation de handicap mental ou atteintes de troubles psychiques",
    ],
    pieces: ["Statuts de l'association", "Dernier bilan financier", "Lettre de motivation"],
  },
  {
    id: "fdva",
    nom: "FDVA",
    etoiles: 4,
    siteWeb: "https://www.associations.gouv.fr/le-fdva.html",
    fenetre: "Prochaine fenêtre de dépôt : mars 2027",
    montant: "Montant indicatif : jusqu'à 5 000 €",
    criteres: ["Association loi 1901", "Au moins un an d'existence"],
    pieces: ["RIB", "Budget prévisionnel", "Compte-rendu d'activité"],
  },
  {
    id: "agence-nationale-du-sport",
    nom: "Agence nationale du Sport",
    etoiles: 2,
    siteWeb: "https://www.agencedusport.fr",
    fenetre: "Prochaine fenêtre de dépôt : à vérifier",
    montant: "Montant indicatif : à vérifier",
    criteres: ["Projet sportif pour sportifs en situation de handicap"],
    pieces: ["Agrément sportif", "Projet associatif"],
  },
];

export function getFinanceurParId(id: string): Financeur | undefined {
  return FINANCEURS_EXEMPLE.find((financeur) => financeur.id === id);
}

const NB_ETOILES = 5;

export function renduEtoiles(score: number): string {
  const pleines = Math.min(NB_ETOILES, Math.max(0, Math.round(score)));
  return "★".repeat(pleines) + "☆".repeat(NB_ETOILES - pleines);
}
