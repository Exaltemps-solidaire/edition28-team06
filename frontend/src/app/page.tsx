import Image from "next/image";
import Link from "next/link";
import { FINANCEURS_EXEMPLE, renduEtoiles } from "@/lib/financeurs";
import styles from "./page.module.css";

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
        <nav className={styles.nav} aria-label="Navigation principale">
          <Link href="/" className={styles.navLienActif} aria-current="page">
            Tableau de bord
          </Link>
          <Link href="/suivi" className={styles.navLien}>
            Suivi des dossiers
          </Link>
        </nav>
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
              <Link href={`/financeurs/${financeur.id}`} className={styles.lienCarte}>
                <div className={styles.carteEntete}>
                  <h3>{financeur.nom}</h3>
                  <span className={styles.score} aria-label={`${financeur.etoiles} étoiles sur 5`}>
                    {renduEtoiles(financeur.etoiles)}
                  </span>
                </div>
                <p className={styles.fenetre}>{financeur.fenetre}</p>
                <span className={styles.verifier}>
                  Score indicatif et fenêtre de dépôt à vérifier sur la source officielle.
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
