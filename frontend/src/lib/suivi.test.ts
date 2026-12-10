import { describe, expect, it } from "vitest";
import { libelleRetour, libelleStatut, OPTIONS_RETOUR, OPTIONS_STATUT } from "./suivi";

describe("libelleStatut", () => {
  it("traduit les statuts connus", () => {
    expect(libelleStatut("envoye")).toBe("Envoyé");
    expect(libelleStatut("en_attente")).toBe("En attente");
  });

  it("renvoie un libellé par défaut pour un statut inconnu, sans planter", () => {
    expect(libelleStatut("autre-chose")).toBe("Statut inconnu");
  });
});

describe("libelleRetour", () => {
  it("traduit les retours connus", () => {
    expect(libelleRetour("oui")).toBe("Oui");
    expect(libelleRetour("non")).toBe("Non");
  });

  it("renvoie un libellé par défaut pour un retour inconnu, sans planter", () => {
    expect(libelleRetour("autre-chose")).toBe("Retour inconnu");
  });
});

describe("options d'édition", () => {
  it("chaque option de statut a un libellé reconnu", () => {
    for (const option of OPTIONS_STATUT) {
      expect(libelleStatut(option)).not.toBe("Statut inconnu");
    }
  });

  it("chaque option de retour a un libellé reconnu", () => {
    for (const option of OPTIONS_RETOUR) {
      expect(libelleRetour(option)).not.toBe("Retour inconnu");
    }
  });
});
