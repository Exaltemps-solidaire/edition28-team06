"use client";

import { useState } from "react";
import { renduEtoiles, type Financeur } from "@/lib/financeurs";
import styles from "./page.module.css";

export function FicheFinanceurEditable({ financeur }: { financeur: Financeur }) {
  const [champs, setChamps] = useState(financeur);
  const [nouveauCritere, setNouveauCritere] = useState("");
  const [nouvellePiece, setNouvellePiece] = useState("");

  function majChamp<K extends keyof Financeur>(champ: K, valeur: Financeur[K]) {
    setChamps((precedent) => ({ ...precedent, [champ]: valeur }));
  }

  function majCritere(index: number, valeur: string) {
    setChamps((p) => ({ ...p, criteres: p.criteres.map((c, i) => (i === index ? valeur : c)) }));
  }

  function supprimerCritere(index: number) {
    setChamps((p) => ({ ...p, criteres: p.criteres.filter((_, i) => i !== index) }));
  }

  function ajouterCritere() {
    if (!nouveauCritere.trim()) return;
    setChamps((p) => ({ ...p, criteres: [...p.criteres, nouveauCritere.trim()] }));
    setNouveauCritere("");
  }

  function majPiece(index: number, valeur: string) {
    setChamps((p) => ({ ...p, pieces: p.pieces.map((c, i) => (i === index ? valeur : c)) }));
  }

  function supprimerPiece(index: number) {
    setChamps((p) => ({ ...p, pieces: p.pieces.filter((_, i) => i !== index) }));
  }

  function ajouterPiece() {
    if (!nouvellePiece.trim()) return;
    setChamps((p) => ({ ...p, pieces: [...p.pieces, nouvellePiece.trim()] }));
    setNouvellePiece("");
  }

  return (
    <>
      <label className={styles.champEdition}>
        <span className={styles.libelleChamp}>Nom</span>
        <input
          className={styles.nomInput}
          value={champs.nom}
          onChange={(e) => majChamp("nom", e.target.value)}
        />
      </label>

      <label className={styles.champEdition}>
        <span className={styles.libelleChamp}>Étoiles (0 à 5)</span>
        <input
          type="number"
          min={0}
          max={5}
          className={styles.input}
          value={champs.etoiles}
          onChange={(e) => majChamp("etoiles", Number(e.target.value))}
        />
      </label>
      <p className={styles.score} aria-label={`${champs.etoiles} étoiles sur 5`}>
        {renduEtoiles(champs.etoiles)}
      </p>

      <label className={styles.champEdition}>
        <span className={styles.libelleChamp}>Site officiel</span>
        <input
          className={styles.input}
          value={champs.siteWeb}
          onChange={(e) => majChamp("siteWeb", e.target.value)}
        />
      </label>
      <p>
        <a href={champs.siteWeb} target="_blank" rel="noopener noreferrer">
          Site officiel
        </a>
      </p>

      <section>
        <h2>Critères</h2>
        <ul className={styles.liste}>
          {champs.criteres.map((critere, index) => (
            <li key={index} className={styles.ligneListeEdition}>
              <input
                className={styles.inputListe}
                aria-label={`Critère ${index + 1}`}
                value={critere}
                onChange={(e) => majCritere(index, e.target.value)}
              />
              <button
                type="button"
                className={styles.boutonSupprimer}
                onClick={() => supprimerCritere(index)}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.ajoutLigne}>
          <input
            className={styles.inputListe}
            placeholder="Nouveau critère"
            aria-label="Nouveau critère"
            value={nouveauCritere}
            onChange={(e) => setNouveauCritere(e.target.value)}
          />
          <button type="button" className={styles.boutonAjouter} onClick={ajouterCritere}>
            + Ajouter
          </button>
        </div>
      </section>

      <section>
        <h2>Montant et période</h2>
        <label className={styles.champEdition}>
          <span className={styles.libelleChamp}>Montant</span>
          <input
            className={styles.input}
            value={champs.montant}
            onChange={(e) => majChamp("montant", e.target.value)}
          />
        </label>
        <label className={styles.champEdition}>
          <span className={styles.libelleChamp}>Fenêtre de dépôt</span>
          <input
            className={styles.input}
            value={champs.fenetre}
            onChange={(e) => majChamp("fenetre", e.target.value)}
          />
        </label>
      </section>

      <section>
        <h2>Pièces à fournir</h2>
        <ul className={styles.liste}>
          {champs.pieces.map((piece, index) => (
            <li key={index} className={styles.ligneListeEdition}>
              <input
                className={styles.inputListe}
                aria-label={`Pièce ${index + 1}`}
                value={piece}
                onChange={(e) => majPiece(index, e.target.value)}
              />
              <button
                type="button"
                className={styles.boutonSupprimer}
                onClick={() => supprimerPiece(index)}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.ajoutLigne}>
          <input
            className={styles.inputListe}
            placeholder="Nouvelle pièce"
            aria-label="Nouvelle pièce"
            value={nouvellePiece}
            onChange={(e) => setNouvellePiece(e.target.value)}
          />
          <button type="button" className={styles.boutonAjouter} onClick={ajouterPiece}>
            + Ajouter
          </button>
        </div>
      </section>
    </>
  );
}
