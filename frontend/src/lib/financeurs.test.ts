import { describe, expect, it } from "vitest";
import { getFinanceurParId } from "./financeurs";

describe("getFinanceurParId", () => {
  it("trouve un financeur existant", () => {
    const financeur = getFinanceurParId("fdva");
    expect(financeur?.nom).toBe("FDVA");
  });

  it("renvoie undefined pour un identifiant inconnu, sans planter", () => {
    expect(getFinanceurParId("inconnu")).toBeUndefined();
  });
});
