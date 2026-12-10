# Plan d'itérations — Phénix (équipe FNBWTD)

- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans `passation/cadrage/` ni dans `passation.json`).
- **Temps restant annoncé** : 60 minutes au total pour le build, à 2026-12-10 16:12 ; reconfirmé à 60 minutes à 2026-12-10 16:33, avant l'itération 1 ; 50 minutes à 2026-12-10 16:48, avant l'itération 2 ; 40 minutes à 2026-12-10 16:59, avant la planification de l'itération 3.
- **Durée d'un tour de test PM Lab** : 10 minutes (valeur par défaut, le développeur ne savait pas).
- **Validation** : pas encore de mention explicite des cadreurs au moment de démarrer les itérations 1 et 2 — le développeur a choisi de coder quand même, à charge pour lui de confronter le plan aux cadreurs ensuite. Vaut aussi pour la planification ci-dessous : à faire valider avant de coder l'itération 3.
- **Nouvelle demande du développeur (2026-12-10 16:59)**, à tailler en itérations plutôt qu'à coder d'un bloc : (1) lien vers le site officiel du financeur, (2) un menu avec deux écrans « suivi des dossiers » et « retours des financeurs » (oui/non), (3) un score plus clair par financeur (étoiles ou note). Détail du découpage ci-dessous.
- **Hors périmètre pour cette session** : voir « À venir » en fin de fichier — le rythme réel (≈10 min par itération au lieu des 23 budgétées) a dégagé de la marge, mais pas assez pour les deux nouveaux écrans de menu dans les 40 minutes restantes.

## Capacité

Le budget initial comptait 23 min/itération (8 codage + 5 publication + 10 tour de test) ; en pratique, les itérations 1 et 2 ont codé en 1 à 2 minutes chacune, donc le cycle réel tourne plutôt autour de 10 minutes. Je garde 23 min comme hypothèse prudente pour la suite, celle qui engage le moins le temps du développeur :

- Itération 3 (nouvelle, cette demande) : ≈23 min → cumulé 23 sur les 40 restantes, reste 17.
- Il reste alors 17 minutes : pas assez pour un cycle complet avec tour de test. L'itération 4 reprend donc le rôle de **stabilisation** déjà prévu (anciennement « itération 3 » avant cette replanification) : pas de nouvel écran, on fiabilise ce qui est publié, on republie, on signale, sans attendre de tour de test formel avant le pitch.

Conséquence du découpage : seule une partie de la nouvelle demande tient dans l'itération 3 (voir ⚠️ et ✂️ plus bas). Le menu « suivi des dossiers / retours des financeurs » sort du périmètre de cette session et repart en tête de la liste « À venir », à coder lors d'un prochain build si le temps du hackathon est prolongé.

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
  - Commité et poussé : `8ecdb6b`.

## Itération 3 : Lien vers le site officiel et score lisible par financeur

- **Contexte** : nouvelle demande du développeur (2026-12-10 16:59), en 3 points. Les 3 ne tiennent pas dans une seule itération de 10 minutes de codage (✂️) :
  1. Lien vers le site officiel du financeur — tient seul, petit.
  2. Un menu avec deux écrans « suivi des dossiers » et « retours des financeurs » (oui/non) — **hors périmètre de cette itération et probablement de cette session** : ce sont deux écrans nouveaux plus un menu de navigation (qui n'existe pas encore), largement au-delà de la règle « un seul écran nouveau au plus ». Repoussé en tête de « À venir », avec un ⚠️ plus bas sur la reprioritisation que ça implique.
  3. Un score plus lisible (étoiles, note sur 10...) — tient avec le point 1, car il modifie les deux écrans déjà publiés (tableau de bord, fiche) sans en créer de nouveau.
  - Cette itération ne retient donc que les points 1 et 3.
- **⚠️ Tension avec une règle déjà posée par l'équipe** : la passation est explicite — « Aucune éligibilité affirmée », toute donnée chiffrée reste « à vérifier sur la source officielle ». Une note sur 10 ou des étoiles *peuvent* se lire comme un verdict calculé et certain, alors que ce sont toujours des exemples codés en dur, pas un score calculé. Proposition retenue pour rester cohérent : des **étoiles sur 5** plutôt qu'une note sur 10 — une échelle à 10 paliers suggère une précision (donc un calcul) qui n'existe pas encore ; 5 paliers restent lisibles d'un coup d'œil sans ce sous-entendu — **et la mention « indicatif, à vérifier sur la source officielle » reste accolée au score**, aussi visible qu'aujourd'hui, pas remplacée par les étoiles.
- **❓ Exemple concret demandé par le développeur** :
  - Fondation de France : ★★★☆☆ *(indicatif — à vérifier sur la source officielle)*
  - FDVA : ★★★★☆ *(indicatif — à vérifier sur la source officielle)*
  - Agence nationale du Sport : ★★☆☆☆ *(indicatif — à vérifier sur la source officielle)*
  - Le nombre d'étoiles reste une donnée d'exemple codée en dur par financeur (pas de calcul) : c'est la donnée `score`/`fenetre`/`criteres` existante qui change de représentation, pas sa nature. Le calcul réel d'un score (règles, pondération) reste dans « À venir » → Analyse d'éligibilité.
  - À valider par le développeur et, pour lui, par les cadreurs : cette échelle (5 étoiles) plutôt qu'une note sur 10 ou un libellé (« Bon profil » etc. actuel).
- **Dans le périmètre** :
  - Ajouter un champ « site officiel » aux données d'exemple des 3 financeurs et l'afficher en lien cliquable sur la fiche (nouvel onglet).
  - Remplacer le badge texte actuel (« À vérifier », « Bon profil », « À approfondir ») par un rendu en étoiles sur 5, sur le tableau de bord et sur la fiche, avec la mention de vérification conservée.
- **Hors périmètre** : menu « suivi des dossiers » / « retours des financeurs » (reporté, voir ⚠️ ci-dessus et « À venir ») ; calcul réel d'un score ; note sur 10 (écartée, voir plus haut) ; données réelles des financeurs.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné la fiche d'un financeur, quand on l'ouvre, alors un lien vers son site officiel est visible et s'ouvre dans un nouvel onglet.
  - Étant donné le tableau de bord ou une fiche financeur, quand on regarde le score, alors il s'affiche en étoiles sur 5 (ex. ★★★☆☆), toujours accompagné de « indicatif, à vérifier sur la source officielle ».
  - Étant donné une valeur d'étoiles hors bornes dans les données (négative ou supérieure à 5), quand le rendu se calcule, alors il reste cohérent (jamais moins de 0 ni plus de 5 étoiles) — vérifié par un test unitaire, pas en relisant l'écran.
- **Hypothèse de l'équipe couverte** : aucune (hypothèses non produites par l'équipe) — répond à une demande du développeur, pas à une étape du scénario PRD.
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/lib/financeurs.ts` (champs `siteWeb` et `etoiles`), `frontend/src/lib/financeurs.test.ts` (test sur le rendu des étoiles, bornes incluses), `frontend/src/app/page.tsx` et `page.module.css` (tableau de bord), `frontend/src/app/financeurs/[id]/page.tsx` et `page.module.css` (fiche) — 6 fichiers, légèrement au-dessus du repère « environ 5 », acceptable ici car deux d'entre eux ne sont que des ajustements CSS.
- **Tests unitaires prévus** : 1, sur la fonction de rendu des étoiles (ex. `renduEtoiles(score)`) — borne basse et haute.
- **Étapes ajoutées à la démo** : sur le tableau de bord, vérifier que les étoiles s'affichent ; sur la fiche, cliquer le lien du site officiel et vérifier qu'il s'ouvre.
- **Bilan** :
  - Temps restant annoncé avant le codage : 40 minutes, redemandé et confirmé à 2026-12-10 16:59 au moment de planifier (pas reposé une seconde fois au lancement du codage, la réponse datait de quelques minutes). Validation cadreurs toujours absente ; le développeur a dit « Tu peux lancer la P3 » après avoir vu le découpage proposé — même pattern qu'aux itérations 1 et 2, assumé pareillement.
  - Durée de codage réelle : 1 minute (budget 8 min, aucun dépassement, pas d'alarme déclenchée).
  - Critères d'acceptation : les trois satisfaits et vérifiés depuis la machine — lien « Site officiel » présent sur la fiche (nouvel onglet, `target="_blank"` + `rel="noopener noreferrer"`) ; étoiles sur 5 affichées sur le tableau de bord et la fiche, toujours accompagnées de « indicatif, à vérifier sur la source officielle » ; `renduEtoiles` reste borné à [0, 5] pour une valeur hors bornes (testé unitairement, pas en relisant l'écran).
  - Rien de reporté sur le périmètre retenu pour cette itération (points 1 et 3 de la demande). Le point 2 (menu suivi des dossiers / retours des financeurs) reste hors périmètre comme annoncé en planifiant — voir « À venir ».
  - Le harnais n'a rien bloqué : `npm test` passait (4 tests, dont 2 nouveaux sur `renduEtoiles`), `verifier-deployabilite.sh` ne signalait aucune borne.
  - Aucun écart au plan.
  - **Modifications** :
    - `frontend/src/lib/financeurs.ts` — remplace le champ `score` (texte libre) par `etoiles` (1-5) et ajoute `siteWeb` par financeur ; nouvelle fonction `renduEtoiles` (critères 2 et 3).
    - `frontend/src/lib/financeurs.test.ts` — 2 tests unitaires sur `renduEtoiles`, bornes incluses (critère 3).
    - `frontend/src/app/page.tsx` — tableau de bord : étoiles au lieu du texte de score (critère 2).
    - `frontend/src/app/financeurs/[id]/page.tsx` — fiche : étoiles, lien « Site officiel » (critères 1 et 2).
    - `e2e/demo.spec.ts` — étape « Je vois son score en étoiles et son site officiel » (hors DoD).
  - Déployé (frontend seul reconstruit, l'api n'a pas changé) et vérifié depuis la machine (`curl localhost:8080/` et fiche financeur pour les étoiles et le lien, `/health` et `/sante` sur 8080 et 8081, tous 200). Démo Playwright rejouée contre `localhost:8080` : passante. Version 3 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : _en cours_.

## Itération 4 (stabilisation) : Ce qui sera montré au pitch tient sans accroc

- **Dans le périmètre** : pas de nouvel écran. Corriger ce que les itérations 1, 2 et 3 ont laissé fragile (le 403 sur une URL de fiche à barre oblique finale relevé au bilan de l'itération 2, accessibilité AA de base, lisibilité sur mobile si le temps le permet, `npm test` et `verifier-deployabilite.sh` au vert), republier, signaler.
- **Hors périmètre** : toute nouvelle fonctionnalité du scénario.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné `npm test`, quand on le lance, alors il passe sans erreur.
  - Étant donné `./scripts/verifier-deployabilite.sh`, quand on le lance, alors il ne signale aucune borne.
  - Étant donné le tableau de bord et une fiche financeur, quand on les relit, alors aucun texte n'est illisible (contraste, taille) et aucun lien n'est vague (« en savoir plus »).
- **Hypothèse de l'équipe couverte** : aucune — itération de stabilisation, pas de fonctionnalité.
- **Codage estimé** : 5 minutes.
- **Fichiers prévus** : selon ce que la vérification trouve (pas de fichiers nouveaux prévus à l'avance).
- **Tests unitaires prévus** : aucun nouveau a priori ; on vérifie que les tests existants passent toujours.
- **Étapes ajoutées à la démo** : aucune — on rejoue celle des itérations 1, 2 et 3 pour confirmer qu'elle passe encore.
- **Bilan** : _à remplir en fin d'itération_.

## À venir (⚠️ ordre reprioritisé le 2026-12-10 suite à la demande du développeur — à valider par les cadreurs, ce n'était pas leur ordre initial)

1. **Menu de navigation + suivi des dossiers / retours des financeurs** — remonté en tête suite à la demande du développeur du 2026-12-10. Fusionne et détaille l'ancien point « Suivi du dossier » (statut envoyé / en attente / retour, rappel de prochaine fenêtre) avec le nouveau besoin « retours des financeurs » (oui/non par financeur) : probablement le même écran, ou deux onglets d'un même menu plutôt que deux écrans séparés — à trancher en planifiant cette itération. Nécessite un premier menu/nav, qui n'existe pas encore dans l'app. Ne tenait pas dans le temps restant de cette session (✂️, voir itération 3).
2. Analyse d'éligibilité — points remplis / à vérifier / problématiques, jamais une éligibilité affirmée (approfondit le score en étoiles de l'itération 3).
3. Rétroplanning du dossier — étapes, pièces à rassembler, délais.
4. Bibliothèque de documents — pièces stockées localement, disponibles ou manquantes pour un financeur donné.
5. Écran « Qui êtes-vous ? » — choix de persona (trésorière / fondateur), changement de rôle à tout moment, sans connexion ni mot de passe.
6. Tableau de bord des financeurs — données au-delà des exemples en dur, si une vraie source se dessine.
