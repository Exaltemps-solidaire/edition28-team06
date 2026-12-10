import Link from "next/link";
import { getFinanceurParId } from "@/lib/financeurs";
import { libelleRetour, libelleStatut, SUIVI_EXEMPLE } from "@/lib/suivi";
import styles from "./page.module.css";

export default function SuiviDossiers() {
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
        {SUIVI_EXEMPLE.map((dossier) => {
          const financeur = getFinanceurParId(dossier.financeurId);
          return (
            <li key={dossier.financeurId} className={styles.carte}>
              <h2>{financeur?.nom ?? "Financeur inconnu"}</h2>
              <div className={styles.cellules}>
                <span className={styles.celluleStatut}>{libelleStatut(dossier.statut)}</span>
                <span
                  className={
                    dossier.retour === "oui" ? styles.celluleRetourOui : styles.celluleRetourAutre
                  }
                >
                  {libelleRetour(dossier.retour)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
