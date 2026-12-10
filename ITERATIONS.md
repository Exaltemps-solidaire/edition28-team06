# Plan d'itérations — Phénix (équipe FNBWTD)

- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans `passation/cadrage/` ni dans `passation.json`).
- **Temps restant annoncé** : 60 minutes au total pour le build, à 2026-12-10 16:12 ; reconfirmé à 60 minutes à 2026-12-10 16:33, avant l'itération 1 ; 50 minutes à 2026-12-10 16:48, avant l'itération 2.
- **Durée d'un tour de test PM Lab** : 10 minutes (valeur par défaut, le développeur ne savait pas).
- **Validation** : pas encore de mention explicite des cadreurs au moment de démarrer l'itération 1 — le développeur a choisi de coder quand même, à charge pour lui de confronter le plan aux cadreurs ensuite.
- **Hors périmètre pour cette session** : voir « À venir » en fin de fichier — probablement non atteint dans les 60 minutes.

## Capacité

Une itération coûte au minimum : codage (jusqu'à 10 min) + publication (≈5 min) + tour de test (10 min) ≈ 23 minutes. Avec 60 minutes :

- Itération 1 : ≈23 min → cumulé 23, reste 37
- Itération 2 : ≈23 min → cumulé 46, reste 14
- Il reste alors 14 minutes : pas assez pour un cycle complet avec tour de test. Cette 3ᵉ itération est donc une **itération de stabilisation** (règle « quand le temps restant ne permet plus qu'une itération, consacre-la à stabiliser ce qui sera montré au pitch ») : pas de nouvel écran, on fiabilise les deux écrans déjà publiés, on republie, on signale, sans attendre de tour de test formel avant le pitch.

Seules les itérations 1 et 2 ajoutent un écran. La 3ᵉ ne fait que stabiliser — les écrans suivants du scénario (analyse d'éligibilité poussée, rétroplanning, bibliothèque de documents, suivi du dossier, écran « Qui êtes-vous ? ») sortent du périmètre de cette session et restent en liste « À venir ».

## Itération 1 : Le squelette Phénix est en ligne, à ses couleurs, avec l'écran du tableau de bord en données d'exemple

- **Dans le périmètre** :
  - Appliquer la charte Phénix a minima (couleurs `#E2652A` / `#2B211C` / fond blanc, logo en en-tête, slogan « Phénix, déploie tes ailes ! ») sur l'écran d'accueil déjà généré par le gabarit Next.
  - Afficher l'écran du tableau de bord des financeurs (étape 1 du scénario) avec 2-3 financeurs d'exemple codés en dur (nom, score d'éligibilité, prochaine fenêtre de dépôt), mention « à vérifier sur la source officielle ».
  - Poser `.env.example` et `DEPLOIEMENT.md` à la racine (gabarit du contrat de déployabilité).
  - Déployer selon `docs/guidelines-deploiement.md` (le `/CLAUDE.md` racine du serveur) et signaler la version.
- **Hors périmètre** : connexion/choix de persona, données réelles, score calculé, clic vers la fiche financeur, tout le reste du scénario.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné l'URL publique de l'équipe, quand on l'ouvre, alors on voit l'écran « tableau de bord des financeurs » aux couleurs de Phénix (pas de noir et blanc), avec le logo et le slogan.
  - Étant donné l'écran affiché, quand on regarde la liste, alors au moins 2 financeurs d'exemple apparaissent avec un score d'éligibilité et une prochaine fenêtre de dépôt, chacun marqué « à vérifier sur la source officielle ».
  - Étant donné `$URL_PUBLIQUE/health` et `$URL_PUBLIQUE/sante`, quand le développeur les ouvre dans son navigateur, alors les deux répondent 200 avec un corps non vide (pas la page de réveil).
- **Hypothèse de l'équipe couverte** : aucune — `cadrage/5-hypotheses.md` est marqué « Pas encore produit » dans la passation ; cette itération couvre la consigne « première livraison = maquette complète aux couleurs de Phénix » du plan de livraison de l'équipe (`cadrage/6-plan-de-livraison.md`, étape 1).
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx`, `frontend/src/app/globals.css`, `frontend/public/logo.png` (copié depuis `passation/contexte/logo.png`, jamais depuis `documents-association/`), `.env.example`, `DEPLOIEMENT.md`.
- **Tests unitaires prévus** : aucun — itération d'affichage pur (données en dur, pas de logique métier, « pas de test sur du balisage pur »).
- **Étapes ajoutées à la démo** (`e2e/demo.spec.ts`) : ouvrir l'URL publique, vérifier la présence du titre « Phénix » et d'au moins un financeur d'exemple.
- **Bilan** :
  - Durée de codage réelle : 2 minutes (budget 8 min, aucun dépassement).
  - Critères d'acceptation : les deux premiers satisfaits et vérifiés depuis la machine (`curl localhost:8080/` et contenu de la page). Le troisième (`$URL_PUBLIQUE/health` et `/sante` depuis le navigateur du développeur) n'est pas vérifiable depuis la machine par construction (URL publique injoignable d'ici) — à confirmer par le développeur dans son navigateur, sans bloquer le signal.
  - Rien de reporté sur le périmètre prévu.
  - Le harnais n'a rien bloqué : `npm test` passait, `verifier-deployabilite.sh` ne signalait aucune borne avant le signal.
  - Deux écarts au plan initial, nécessaires pour déployer :
    - Les `Dockerfile` (`api/`, `frontend/`) utilisaient des noms d'image courts (`node:24-alpine`, `nginx:1.27-alpine`) ; qualifiés en `docker.io/library/...` comme l'exige le `/CLAUDE.md` du serveur.
    - `podman-compose.yml` n'existait pas encore à la racine de l'app : écrit selon la recette du serveur (réseau `core-network`, images `localhost:5000/team06/...`, ports 8080/8081).
  - **Modifications** :
    - `frontend/src/app/page.tsx` — tableau de bord des financeurs avec 3 financeurs d'exemple codés en dur (critère 2).
    - `frontend/src/app/page.module.css` — mise en page du tableau de bord (critère 1).
    - `frontend/src/app/globals.css` — variables de couleur de la charte Phénix, suppression du mode sombre automatique (critère 1).
    - `frontend/src/app/layout.tsx` — titre, description et langue `fr` (critère 1).
    - `frontend/public/logo.png` — logo copié depuis `passation/contexte/logo.png` (critère 1).
    - `.env.example` — variable `PORT` documentée (contrat de déployabilité).
    - `DEPLOIEMENT.md` — page de déploiement pour la Forge (contrat de déployabilité).
    - `podman-compose.yml` (nouveau) — services `frontend` (8080) et `api` (8081) sur `core-network`.
    - `api/Dockerfile`, `frontend/Dockerfile` — images de base qualifiées `docker.io/library/...`.
    - `e2e/demo.spec.ts` — étape « Je vois le tableau de bord des financeurs de Phénix » (hors DoD).
  - Déployé et vérifié depuis la machine (`curl localhost:8080/`, `/health`, `/sante`, et `localhost:8081/health`, `/sante`, tous 200). Version 1 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : `46d09c4`.

## Itération 2 : On ouvre la fiche d'un financeur depuis le tableau de bord

- **Dans le périmètre** :
  - Un clic sur un financeur du tableau de bord ouvre sa fiche détaillée : critères d'éligibilité, montant indicatif, période de dépôt, pièces à fournir, toutes marquées « à vérifier sur la source officielle » (données d'exemple, toujours codées en dur à ce stade).
  - Un lookup simple (`getFinanceurParId` ou équivalent) va chercher le financeur dans le tableau d'exemples : c'est la première logique métier, même minime.
- **Hors périmètre** : score d'éligibilité calculé, analyse détaillée des points à vérifier, rétroplanning, bibliothèque de documents.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné le tableau de bord affiché, quand on clique sur un financeur, alors sa fiche s'ouvre avec critères, montant, période et pièces à fournir.
  - Étant donné la fiche d'un financeur, quand on la lit, alors chaque donnée chiffrée ou datée porte la mention « à vérifier sur la source officielle ».
  - Étant donné un identifiant de financeur inconnu, quand la fiche le cherche, alors le lookup ne plante pas (retourne un état géré, pas une exception non attrapée).
- **Hypothèse de l'équipe couverte** : aucune (hypothèses non produites par l'équipe) — couvre l'étape 3 du scénario PRD (« Fiche financeur »).
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/app/financeurs/[id]/page.tsx` (nouveau), `frontend/src/app/page.tsx` (liens cliquables), `frontend/src/lib/financeurs.ts` (données d'exemple + lookup), `frontend/src/lib/financeurs.test.ts`.
- **Tests unitaires prévus** : 1, sur `getFinanceurParId` — trouve un financeur existant, renvoie un état géré (`undefined` ou équivalent) pour un identifiant inconnu.
- **Étapes ajoutées à la démo** : depuis le tableau de bord, cliquer sur le premier financeur, vérifier que la fiche affiche son nom et la mention « à vérifier sur la source officielle ».
- **Bilan** :
  - Temps restant annoncé en début d'itération : 50 minutes, à 2026-12-10 16:48. Validation cadreurs toujours absente ; le développeur a redemandé explicitement l'itération 2 (« Parfait, passe à l'itération 2 »), ce qui vaut feu vert du développeur, pas des cadreurs — même écart qu'à l'itération 1, assumé pareillement.
  - Durée de codage réelle : 1 minute (budget 8 min, aucun dépassement, pas d'alarme déclenchée).
  - Critères d'acceptation : les trois satisfaits et vérifiés depuis la machine — clic (lien `<a>` généré par Next sans slash finale) ouvre la fiche avec critères/montant/période/pièces ; chaque donnée chiffrée ou datée porte la mention « à vérifier sur la source officielle » ; un identifiant inconnu ne fait planter ni le lookup (test unitaire) ni l'app (404 propre côté nginx, pas d'erreur serveur).
  - Rien de reporté sur le périmètre prévu.
  - Le harnais n'a rien bloqué : `npm test` passait (2 nouveaux tests sur `getFinanceurParId`), `verifier-deployabilite.sh` ne signalait aucune borne.
  - Un écart relevé en vérifiant, sans impact sur le périmètre : une URL avec barre oblique finale (`/financeurs/fdva/`) rend 403 côté nginx (la route statique générée par Next n'a pas d'`index.html` dans le sous-dossier, et `try_files` ne retombe pas sur `=404` pour un répertoire existant sans index). Sans conséquence ici : les liens que l'app génère elle-même n'ont jamais de barre oblique finale (vérifié dans le HTML rendu). Noté pour une itération de stabilisation si quelqu'un saisit l'URL à la main.
  - **Modifications** :
    - `frontend/src/lib/financeurs.ts` (nouveau) — données d'exemple enrichies (critères, montant, pièces) et `getFinanceurParId` (critères 1 et 2).
    - `frontend/src/lib/financeurs.test.ts` (nouveau) — 2 tests unitaires sur le lookup (critère 3).
    - `frontend/src/app/financeurs/[id]/page.tsx` (nouveau) — fiche financeur, avec état géré pour un id inconnu (critères 1, 2, 3).
    - `frontend/src/app/financeurs/[id]/page.module.css` (nouveau) — mise en page de la fiche.
    - `frontend/src/app/page.tsx` — import des données depuis `lib/financeurs`, cartes du tableau de bord cliquables vers la fiche (critère 1).
    - `frontend/src/app/page.module.css` — style du lien de carte (`.lienCarte`).
    - `e2e/demo.spec.ts` — étape « J'ouvre la fiche d'un financeur » (hors DoD).
  - Déployé (frontend seul reconstruit, l'api n'a pas changé) et vérifié depuis la machine (`curl localhost:8080/`, fiche financeur, `/health`, `/sante` sur 8080 et 8081, tous 200 sauf le cas de barre oblique finale ci-dessus). Démo Playwright rejouée contre `localhost:8080` : passante. Version 2 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : _en cours_.

## Itération 3 (stabilisation) : Ce qui sera montré au pitch tient sans accroc

- **Dans le périmètre** : pas de nouvel écran. Corriger ce que les itérations 1 et 2 ont laissé fragile (accessibilité AA de base, lisibilité sur mobile si le temps le permet, `npm test` et `verifier-deployabilite.sh` au vert), republier, signaler.
- **Hors périmètre** : toute nouvelle fonctionnalité du scénario.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné `npm test`, quand on le lance, alors il passe sans erreur.
  - Étant donné `./scripts/verifier-deployabilite.sh`, quand on le lance, alors il ne signale aucune borne.
  - Étant donné le tableau de bord et une fiche financeur, quand on les relit, alors aucun texte n'est illisible (contraste, taille) et aucun lien n'est vague (« en savoir plus »).
- **Hypothèse de l'équipe couverte** : aucune — itération de stabilisation, pas de fonctionnalité.
- **Codage estimé** : 5 minutes.
- **Fichiers prévus** : selon ce que la vérification trouve (pas de fichiers nouveaux prévus à l'avance).
- **Tests unitaires prévus** : aucun nouveau a priori ; on vérifie que les tests existants passent toujours.
- **Étapes ajoutées à la démo** : aucune — on rejoue celle des itérations 1 et 2 pour confirmer qu'elle passe encore.
- **Bilan** : _à remplir en fin d'itération_.

## À venir (non détaillé, ordre de priorité du plan de livraison de l'équipe)

1. Analyse d'éligibilité — points remplis / à vérifier / problématiques, jamais une éligibilité affirmée (approfondit la fiche financeur de l'itération 2).
2. Rétroplanning du dossier — étapes, pièces à rassembler, délais.
3. Bibliothèque de documents — pièces stockées localement, disponibles ou manquantes pour un financeur donné.
4. Suivi du dossier — statut envoyé / en attente / retour, rappel de la prochaine fenêtre de dépôt.
5. Écran « Qui êtes-vous ? » — choix de persona (trésorière / fondateur), changement de rôle à tout moment, sans connexion ni mot de passe.
6. Tableau de bord des financeurs — données au-delà des exemples en dur, si une vraie source se dessine.
