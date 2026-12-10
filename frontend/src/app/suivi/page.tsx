"use client";

import { useState } from "react";
import Link from "next/link";
import { getFinanceurParId } from "@/lib/financeurs";
import {
  libelleRetour,
  libelleStatut,
  OPTIONS_RETOUR,
  OPTIONS_STATUT,
  SUIVI_EXEMPLE,
  type Retour,
  type StatutEnvoi,
} from "@/lib/suivi";
import styles from "./page.module.css";

export default function SuiviDossiers() {
  const [dossiers, setDossiers] = useState(SUIVI_EXEMPLE);

  function modifierStatut(financeurId: string, statut: StatutEnvoi) {
    setDossiers((precedent) =>
      precedent.map((d) => (d.financeurId === financeurId ? { ...d, statut } : d)),
    );
  }

  function modifierRetour(financeurId: string, retour: Retour) {
    setDossiers((precedent) =>
      precedent.map((d) => (d.financeurId === financeurId ? { ...d, retour } : d)),
    );
  }

  return (
    <main className={styles.main}>
      <nav className={styles.nav} aria-label="Navigation principale">
        <Link href="/" className={styles.navLien}>
          Tableau de bord
        </Link>
        <Link href="/suivi" className={styles.navLienActif} aria-current="page">
          Suivi des dossiers
        </Link>
      </nav>
      <h1>Suivi des dossiers</h1>
      <p className={styles.sousTitre}>
        Statut d&apos;envoi et retour de chaque financeur. Exemples de démonstration, pas des
        données réelles.
      </p>
      <ul className={styles.liste}>
        {dossiers.map((dossier) => {
          const financeur = getFinanceurParId(dossier.financeurId);
          return (
            <li key={dossier.financeurId} className={styles.carte}>
              <h2>{financeur?.nom ?? "Financeur inconnu"}</h2>
              <div className={styles.cellules}>
                <label className={styles.champEdition}>
                  <span className={styles.libelleChamp}>Statut d&apos;envoi</span>
                  <select
                    className={styles.celluleStatut}
                    value={dossier.statut}
                    onChange={(e) =>
                      modifierStatut(dossier.financeurId, e.target.value as StatutEnvoi)
                    }
                  >
                    {OPTIONS_STATUT.map((option) => (
                      <option key={option} value={option}>
                        {libelleStatut(option)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.champEdition}>
                  <span className={styles.libelleChamp}>Retour</span>
                  <select
                    className={
                      dossier.retour === "oui" ? styles.celluleRetourOui : styles.celluleRetourAutre
                    }
                    value={dossier.retour}
                    onChange={(e) => modifierRetour(dossier.financeurId, e.target.value as Retour)}
                  >
                    {OPTIONS_RETOUR.map((option) => (
                      <option key={option} value={option}>
                        {libelleRetour(option)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
