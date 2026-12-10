import Link from "next/link";
import { FINANCEURS_EXEMPLE, getFinanceurParId } from "@/lib/financeurs";
import { FicheFinanceurEditable } from "./FicheFinanceurEditable";
import styles from "./page.module.css";

export function generateStaticParams() {
  return FINANCEURS_EXEMPLE.map((financeur) => ({ id: financeur.id }));
}

export default async function FicheFinanceur({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const financeur = getFinanceurParId(id);

  if (!financeur) {
    return (
      <main className={styles.main}>
        <Link href="/" className={styles.retour}>
          ← Retour au tableau de bord
        </Link>
        <p>Financeur introuvable.</p>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.retour}>
        ← Retour au tableau de bord
      </Link>
      <FicheFinanceurEditable financeur={financeur} />
      <span className={styles.verifier}>
        Score indicatif et toutes ces informations sont des exemples à vérifier sur la source
        officielle.
      </span>
    </main>
  );
}
