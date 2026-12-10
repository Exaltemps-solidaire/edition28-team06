export type StatutEnvoi = "envoye" | "en_attente" | "pas_envoye";
export type Retour = "oui" | "non" | "en_attente";

export type SuiviDossier = {
  financeurId: string;
  statut: StatutEnvoi;
  retour: Retour;
};

export const SUIVI_EXEMPLE: SuiviDossier[] = [
  { financeurId: "fondation-de-france", statut: "envoye", retour: "oui" },
  { financeurId: "fdva", statut: "envoye", retour: "non" },
  { financeurId: "agence-nationale-du-sport", statut: "en_attente", retour: "en_attente" },
];

export const OPTIONS_STATUT: StatutEnvoi[] = ["envoye", "en_attente", "pas_envoye"];
export const OPTIONS_RETOUR: Retour[] = ["oui", "non", "en_attente"];

export function libelleStatut(statut: string): string {
  switch (statut) {
    case "envoye":
      return "Envoyé";
    case "en_attente":
      return "En attente";
    case "pas_envoye":
      return "Pas encore envoyé";
    default:
      return "Statut inconnu";
  }
}

export function libelleRetour(retour: string): string {
  switch (retour) {
    case "oui":
      return "Oui";
    case "non":
      return "Non";
    case "en_attente":
      return "En attente de retour";
    default:
      return "Retour inconnu";
  }
}
