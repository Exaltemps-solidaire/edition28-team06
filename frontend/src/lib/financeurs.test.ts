import { describe, expect, it } from "vitest";
import { getFinanceurParId, renduEtoiles } from "./financeurs";

describe("getFinanceurParId", () => {
  it("trouve un financeur existant", () => {
    const financeur = getFinanceurParId("fdva");
    expect(financeur?.nom).toBe("FDVA");
  });

  it("renvoie undefined pour un identifiant inconnu, sans planter", () => {
    expect(getFinanceurParId("inconnu")).toBeUndefined();
  });
});

describe("renduEtoiles", () => {
  it("affiche le bon nombre d'étoiles pleines et vides", () => {
    expect(renduEtoiles(3)).toBe("★★★☆☆");
  });

  it("reste entre 0 et 5 étoiles pour une valeur hors bornes", () => {
    expect(renduEtoiles(-2)).toBe("☆☆☆☆☆");
    expect(renduEtoiles(8)).toBe("★★★★★");
  });
});
