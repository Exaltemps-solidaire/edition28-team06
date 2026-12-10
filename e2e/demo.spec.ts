import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois le tableau de bord des financeurs de Phénix", async () => {
    await expect(page.getByRole("heading", { name: "Phénix" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Fondation de France" })).toBeVisible();
  });

  await test.step("Je bascule le tableau de bord en vue tableau", async () => {
    await page.getByRole("button", { name: "Tableau" }).click();
    await expect(page.getByRole("link", { name: "Fondation de France" })).toBeVisible();
    await page.getByRole("button", { name: "Cartes" }).click();
  });

  await test.step("J'ouvre la fiche d'un financeur", async () => {
    await page.getByRole("heading", { name: "FDVA" }).click();
    await expect(page.getByRole("heading", { name: "FDVA" })).toBeVisible();
    await expect(page.getByText("à vérifier sur la source officielle").first()).toBeVisible();
  });

  await test.step("Je vois son score en étoiles et son site officiel", async () => {
    await expect(page.getByText("★★★★☆")).toBeVisible();
    await expect(page.getByRole("link", { name: "Site officiel" })).toBeVisible();
  });

  await test.step("Je modifie le montant de la fiche financeur", async () => {
    const montant = page.getByLabel("Montant");
    await montant.fill("10 000 €");
    await expect(montant).toHaveValue("10 000 €");
  });

  await test.step("Je retourne au tableau de bord puis j'ouvre le suivi des dossiers", async () => {
    await page.getByRole("link", { name: "Tableau de bord" }).click();
    await page.getByRole("link", { name: "Suivi des dossiers" }).click();
    await expect(page.getByRole("heading", { name: "Suivi des dossiers" })).toBeVisible();
  });

  await test.step("Je vois le statut d'envoi et le retour de chaque financeur", async () => {
    const retours = page.getByRole("combobox", { name: "Retour" });
    await expect(retours.first()).toHaveValue("oui");
    await expect(retours.nth(1)).toHaveValue("non");
  });

  await test.step("Je modifie le retour d'un financeur depuis le suivi", async () => {
    const retours = page.getByRole("combobox", { name: "Retour" });
    await retours.nth(1).selectOption("oui");
    await expect(retours.nth(1)).toHaveValue("oui");
  });
});
