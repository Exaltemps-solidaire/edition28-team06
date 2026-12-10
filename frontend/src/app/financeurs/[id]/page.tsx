import Link from "next/link";
import { FINANCEURS_EXEMPLE, getFinanceurParId } from "@/lib/financeurs";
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
      <h1>{financeur.nom}</h1>
      <p className={styles.score}>{financeur.score}</p>
      <section>
        <h2>Critères</h2>
        <ul>
          {financeur.criteres.map((critere) => (
            <li key={critere}>{critere}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Montant et période</h2>
        <p>{financeur.montant}</p>
        <p>{financeur.fenetre}</p>
      </section>
      <section>
        <h2>Pièces à fournir</h2>
        <ul>
          {financeur.pieces.map((piece) => (
            <li key={piece}>{piece}</li>
          ))}
        </ul>
      </section>
      <span className={styles.verifier}>
        Toutes ces informations sont des exemples à vérifier sur la source officielle.
      </span>
    </main>
  );
}
