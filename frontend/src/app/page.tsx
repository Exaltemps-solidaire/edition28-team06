import Image from "next/image";
import styles from "./page.module.css";

const FINANCEURS_EXEMPLE = [
  {
    id: "fondation-de-france",
    nom: "Fondation de France",
    score: "À vérifier",
    fenetre: "Prochaine fenêtre de dépôt : janvier 2027",
  },
  {
    id: "fdva",
    nom: "FDVA",
    score: "Bon profil",
    fenetre: "Prochaine fenêtre de dépôt : mars 2027",
  },
  {
    id: "agence-nationale-du-sport",
    nom: "Agence nationale du Sport",
    score: "À approfondir",
    fenetre: "Prochaine fenêtre de dépôt : à vérifier",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.entete}>
        <Image
          className={styles.logo}
          src="/logo.png"
          alt="Logo de Phénix"
          width={160}
          height={56}
          priority
        />
        <div className={styles.titreApp}>
          <h1>Phénix</h1>
          <span className={styles.slogan}>Phénix, déploie tes ailes !</span>
        </div>
      </header>
      <main className={styles.main}>
        <h2>Les financeurs</h2>
        <p className={styles.sousTitre}>
          Les financeurs suivis par l&apos;association, avec leur fenêtre de
          dépôt. Exemples de démonstration, pas des données réelles.
        </p>
        <ul className={styles.liste}>
          {FINANCEURS_EXEMPLE.map((financeur) => (
            <li key={financeur.id} className={styles.carte}>
              <div className={styles.carteEntete}>
                <h3>{financeur.nom}</h3>
                <span className={styles.score}>{financeur.score}</span>
              </div>
              <p className={styles.fenetre}>{financeur.fenetre}</p>
              <span className={styles.verifier}>
                Score et fenêtre de dépôt à vérifier sur la source officielle.
              </span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
