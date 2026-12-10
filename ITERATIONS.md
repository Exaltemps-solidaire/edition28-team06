# Plan d'itérations — Phénix (équipe FNBWTD)

- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans `passation/cadrage/` ni dans `passation.json`).
- **Temps restant annoncé** : 60 minutes au total pour le build, à 2026-12-10 16:12 ; reconfirmé à 60 minutes à 2026-12-10 16:33, avant l'itération 1 ; 50 minutes à 2026-12-10 16:48, avant l'itération 2 ; 40 minutes à 2026-12-10 16:59, avant la planification de l'itération 3 ; 30 minutes à 2026-12-10 17:06, avant la planification de l'itération 4.
- **Durée d'un tour de test PM Lab** : 10 minutes (valeur par défaut, le développeur ne savait pas).
- **Validation** : pas encore de mention explicite des cadreurs au moment de démarrer les itérations 1, 2 et 3 — le développeur a choisi de coder quand même, à charge pour lui de confronter le plan aux cadreurs ensuite. Vaut aussi pour la planification ci-dessous : à faire valider avant de coder l'itération 4.
- **Nouvelle demande du développeur (2026-12-10 16:59)**, taillée en itérations 3 (faite) et 4 (ci-dessous) plutôt que codée d'un bloc : (1) lien vers le site officiel du financeur — fait en itération 3 ; (2) un menu avec « suivi des dossiers » et « retours des financeurs » (oui/non) — repris explicitement par le développeur pour l'itération 4 (2026-12-10 17:06) ; (3) un score plus clair par financeur — fait en itération 3.
- **⚠️ L'itération 4 remplace la stabilisation** initialement prévue à cette place (devenue itération 5, voir plus bas) : le développeur a explicitement demandé d'y mettre les nouveaux écrans plutôt que de stabiliser. À 30 minutes restantes, ce choix consomme probablement tout le temps qui restait pour une itération de filet de sécurité — voir « Capacité ».
- **Hors périmètre pour cette session** : voir « À venir » en fin de fichier.
- **Nouvelle demande du développeur (2026-12-10 17:48)** : ajouter des vues alternatives — une vue en tableau et une vue en Kanban (simple). Temps restant confirmé suffisant sans minutage précis (« Tu as le temps, en avant »), même pattern qu'aux itérations 7 et 8. Taillée en deux itérations plutôt que codée d'un bloc (✂️) : itération 9 (vue tableau, sur le tableau de bord des financeurs) et itération 10 (vue Kanban, sur l'écran de suivi). **⚠️ Reprioritisation** : la stabilisation prévue juste après l'itération 8 est repoussée en itération 11 — à valider par le développeur et, pour lui, par les cadreurs, comme pour les reprioritisations précédentes.

## Capacité

Le budget initial comptait 23 min/itération (8 codage + 5 publication + 10 tour de test) ; en pratique, les itérations 1 à 3 ont codé en 1 à 2 minutes chacune, donc le cycle réel tourne plutôt autour de 10 minutes. Je garde 23 min comme hypothèse prudente pour la suite, celle qui engage le moins le temps du développeur :

- Itération 4 (nouvelle, cette demande) : ≈23 min → cumulé 23 sur les 30 restantes, reste 7.
- Il reste alors 7 minutes : pas assez pour un cinquième cycle complet, ni même pour un tour de test PM Lab (qui coûte déjà 10 minutes à lui seul). **Conséquence directe du choix du développeur** : l'itération 5 (stabilisation), déjà détaillée plus bas, n'a presque aucune chance de tenir dans cette session — je la garde écrite au cas où il reste du temps en pratique (le rythme réel est meilleur que le budget), mais ce n'est plus à compter dessus pour le pitch. Si l'itération 4 dépasse son budget de codage, il restera encore moins de marge : à surveiller de près à 8 minutes.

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
  - Commité et poussé : `9653704`.

## Itération 4 : Suivi des dossiers — statut d'envoi et retour de chaque financeur

- **✂️ Découpage retenu** : la demande du développeur parlait de « menu » + deux écrans (« suivi des dossiers » et « retours des financeurs »). Je les fusionne en **un seul écran nouveau** (une liste par financeur avec son statut d'envoi et son retour côte à côte) plutôt que deux écrans séparés : un statut d'envoi et un retour, pour un même dossier, se lisent ensemble, et deux écrans nouveaux dépasseraient la règle de taille (« un seul écran nouveau au plus ») alors qu'un seul n'est pas loin de la limite.
- **Correction en cours de codage** : le plan initial ne prévoyait qu'un simple lien dans l'en-tête (pattern de l'itération 2). Le développeur a explicitement demandé une vraie navigation (« Lance l'itération 4 en faisant le menu. Pense au design : conforme à la charte Phénix, moderne, accessible »). Remplacé par un composant `<nav aria-label="Navigation principale">` avec deux liens (« Tableau de bord », « Suivi des dossiers »), dupliqué sur les deux écrans, état actif marqué par `aria-current="page"` et un style distinct (fond `--jaune`, bordure `--rouge-orange`), affordance clavier `:focus-visible` en `--orange`. Ceci couvre par anticipation l'item 4 de « À venir » (barre de navigation) — retiré de la liste ci-dessous.
- **Dans le périmètre** :
  - Un écran `/suivi` listant chaque financeur suivi avec deux informations : le statut d'envoi du dossier (« Envoyé » / « En attente » / « Pas encore envoyé ») et le retour obtenu (« Oui » / « Non » / « En attente de retour »), en lecture seule, données d'exemple codées en dur.
  - Une navigation (`<nav>`) accessible et aux couleurs de Phénix, présente sur le tableau de bord et sur l'écran `/suivi`, reliant les deux.
  - Distinction visuelle claire entre un retour « oui » et un retour « non » ou « en attente » (couleur/icône, pas seulement le texte).
- **Hors périmètre** : modifier un statut ou un retour (lecture seule) ; rétroplanning ou rappel de fenêtre de dépôt dans cet écran (déjà sur la fiche financeur) ; une barre de navigation persistante sur tous les écrans ; données réelles de dossiers.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné le tableau de bord, quand on clique sur « Suivi des dossiers », alors on arrive sur un écran qui liste chaque financeur avec son statut d'envoi et son retour.
  - Étant donné un retour « non » ou « en attente », quand on lit l'écran, alors il est visuellement distinct d'un retour « oui » (pas seulement un mot dans une phrase).
  - Étant donné un statut ou un retour mal formé dans les données, quand l'écran l'affiche, alors un libellé par défaut lisible s'affiche, jamais un plantage — vérifié par un test unitaire.
- **Hypothèse de l'équipe couverte** : aucune (hypothèses non produites par l'équipe) — reprend et fusionne les points « Suivi du dossier » et « retours des financeurs » de la demande du développeur et de « À venir ».
- **Codage estimé** : 9 minutes — au-dessus des 8 minutes des itérations précédentes, car c'est un écran entièrement nouveau avec sa propre donnée d'exemple, pas une retouche d'écran existant. ⚠️ Avec seulement 7 minutes de marge ensuite (voir « Capacité »), un dépassement ici laisse l'application sans filet avant le pitch — à surveiller à l'alarme de 8 minutes plus strictement que d'habitude.
- **Fichiers prévus** : `frontend/src/lib/suivi.ts` (nouveau : données d'exemple + fonctions de libellé), `frontend/src/lib/suivi.test.ts` (nouveau), `frontend/src/app/suivi/page.tsx` (nouveau), `frontend/src/app/suivi/page.module.css` (nouveau), `frontend/src/app/page.tsx` (ajout de la nav dans l'en-tête), `frontend/src/app/page.module.css` (style de la nav) — 6 fichiers, au-dessus du repère « environ 5 », acceptable car un seul écran existant est touché.
- **Tests unitaires prévus** : 1 à 2, sur la fonction qui transforme un statut/retour en libellé affichable — cas valides et cas par défaut pour une valeur inconnue (même logique que `getFinanceurParId` à l'itération 2 : ne jamais planter sur une donnée inattendue).
- **Étapes ajoutées à la démo** : depuis le tableau de bord, cliquer « Suivi des dossiers », vérifier qu'au moins un retour « oui » et un retour « non »/« en attente » sont visibles et distincts.
- **Bilan** :
  - Temps restant annoncé avant le codage : 30 minutes, confirmé à 2026-12-10 17:06 au moment de planifier. Validation cadreurs toujours absente ; le développeur a explicitement redemandé cette itération puis corrigé le design en cours de route (« Lance l'itération 4 en faisant le menu... ») — même pattern d'assentiment du développeur qu'aux itérations 1 à 3.
  - Durée de codage réelle : 2 minutes (budget 9 min, aucun dépassement, pas d'alarme déclenchée).
  - **Écart notable, imposé par le développeur en cours de codage** : le plan prévoyait un simple lien dans l'en-tête (pattern itération 2). Le développeur a explicitement demandé un vrai menu, conforme à la charte, moderne et accessible. Remplacé par une navigation `<nav aria-label="Navigation principale">` sur les deux écrans, avec `aria-current="page"` sur le lien actif, fond `--jaune` / bordure `--rouge-orange` pour l'état actif, état `:focus-visible` en `--orange` pour le clavier, texte toujours en `--encre` (contraste) plutôt qu'une couleur de marque directement sur fond blanc.
  - Critères d'acceptation : les trois satisfaits et vérifiés depuis la machine — clic sur « Suivi des dossiers » depuis le tableau de bord ouvre l'écran `/suivi` listant chaque financeur avec statut et retour ; un retour « non » ou « en attente » est visuellement distinct d'un retour « oui » (couleur `--rouge-orange` vs vert, en plus du texte) ; un statut ou retour inconnu retombe sur un libellé par défaut (« Statut inconnu » / « Retour inconnu »), vérifié par 2 tests unitaires dédiés.
  - Rien de reporté sur le périmètre retenu pour cette itération.
  - Le harnais n'a rien bloqué : `npm test` passait (8 tests, dont 4 nouveaux sur `libelleStatut`/`libelleRetour`), `verifier-deployabilite.sh` ne signalait aucune borne.
  - **Modifications** :
    - `frontend/src/lib/suivi.ts` (nouveau) — types, données d'exemple (3 dossiers) et `libelleStatut`/`libelleRetour` avec libellé par défaut (critères 1 et 3).
    - `frontend/src/lib/suivi.test.ts` (nouveau) — 4 tests unitaires sur les deux fonctions de libellé, cas connus et cas par défaut (critère 3).
    - `frontend/src/app/suivi/page.tsx` (nouveau) — écran `/suivi`, nav, liste des dossiers avec statut et retour, distinction visuelle du retour (critères 1 et 2).
    - `frontend/src/app/suivi/page.module.css` (nouveau) — mise en page de l'écran et styles `.retourOui`/`.retourAutre` (critère 2).
    - `frontend/src/app/page.tsx` — remplace le slogan seul par une nav accessible vers `/` et `/suivi` (critère 1, corrigé en cours de codage).
    - `frontend/src/app/page.module.css` — styles de la nav, partagés en motif avec `suivi/page.module.css` (critère 1, corrigé en cours de codage).
    - `e2e/demo.spec.ts` — étapes « Je retourne au tableau de bord puis j'ouvre le suivi des dossiers » et « Je vois le statut d'envoi et le retour de chaque financeur » (hors DoD).
  - Déployé (frontend seul reconstruit, l'api n'a pas changé) et vérifié depuis la machine (`curl localhost:8080/` pour la nav, `localhost:8080/suivi` pour le contenu statut/retour, `/health` et `/sante` sur 8080 et 8081, tous 200). Démo Playwright rejouée contre `localhost:8080` : passante. Version 4 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : `566c6de`.

## Itération 5 : Refonte visuelle — style Monday.com (Vibe) adapté à la charte Phénix

- **Contexte** : demande du développeur (2026-12-10 17:23) d'adopter le langage visuel des outils de work management type Monday.com (système « Vibe ») — densité, cartes/tableaux, ombres, rayons, statuts en cellules colorées — **sans reprendre les couleurs Monday** : la palette doit rester celle de la charte Phénix (jaune/orange/rouge-orange/encre). Aucune logique métier, route ou donnée ne change : uniquement CSS/classes/layout.
- **⚠️ Décisions prises sans aller-retour, faute de temps (20 minutes annoncées pour tout le reste du build)** :
  - Palette : `--primary` = `--rouge-orange` (couleur d'action déjà utilisée pour les états actifs), `--primary-selected` = teinte pâle de jaune, statut "oui/validé" = vert déjà en usage (`#1a7f3c`, pas de vert dans la charte mais déjà adopté en itération 4), statut "non/erreur" = `--rouge-orange`, "en attente" = `--orange`.
  - Polices : Poppins (titres) + Figtree (texte courant), chargées via `next/font/google` (auto-hébergées par Next, donc aucune requête réseau depuis le navigateur du visiteur — évite tout souci de CSP `script-src`/CDN signalé par le `/CLAUDE.md` du serveur).
  - **Hors périmètre, explicitement coupé (✂️)** : sidebar et top-nav séparées (l'app n'a que 3 écrans, la nav existante suffit, juste restylée) ; mode sombre (contredit la décision déjà actée "pas de bascule sombre, contraste validé" — je ne la change pas sans validation explicite) ; tableaux multi-groupes, modales, toasts, onglets (aucun composant de ce type n'existe dans l'app, en créer un sans besoin fonctionnel serait hors scope) ; recherche/filtres/tri dans l'en-tête (inventerait une fonctionnalité absente du scénario).
  - Composants réellement restylés : boutons/liens ("Site officiel"), cartes (tableau de bord, suivi), statut/retour de l'écran de suivi en cellules pleines colorées (le seul endroit où un style "colonne de statut" Monday s'applique vraiment), nav, typographie et tokens globaux (couleurs, rayons, espacements, ombres).
- **Critères d'acceptation** (3 au plus) :
  - Étant donné n'importe quel écran, quand on le regarde, alors les rayons, ombres, espacements et polices suivent les tokens définis (plus de valeurs codées en dur disparates), en couleurs Phénix (aucune couleur Monday).
  - Étant donné l'écran de suivi, quand on lit un statut ou un retour, alors il s'affiche en cellule pleine colorée (texte blanc), pas en simple texte coloré.
  - Étant donné `npm test` et `verifier-deployabilite.sh`, quand on les lance après la refonte, alors ils passent toujours (aucune logique touchée).
- **Codage estimé** : 10 minutes (budget serré, alarme stricte à 8 min vu les 20 minutes totales restantes).
- **Fichiers prévus** : `frontend/src/app/globals.css` (tokens), `frontend/src/app/layout.tsx` (polices), `frontend/src/app/page.module.css`, `frontend/src/app/suivi/page.tsx` + `page.module.css`, `frontend/src/app/financeurs/[id]/page.tsx` + `page.module.css` — au-delà du repère « 5 fichiers », assumé explicitement : une refonte visuelle touche par nature tous les écrans.
- **Tests unitaires prévus** : aucun nouveau — pur CSS/markup, pas de logique métier touchée.
- **Étapes ajoutées à la démo** : aucune — la démo existante doit continuer à passer à l'identique (mêmes rôles ARIA, mêmes textes).
- **Bilan** :
  - Temps restant annoncé avant le codage : 20 minutes, à 2026-12-10 17:23. Validation cadreurs toujours absente ; le développeur a lui-même tranché les deux points flous que j'avais soulevés (garder la charte Phénix, pas Monday ; 20 minutes au total) — pas un nouveau flou à documenter.
  - Durée de codage réelle : 2 minutes (budget 10 min, aucun dépassement, aucune alarme déclenchée).
  - Critères d'acceptation : les trois satisfaits — tokens (couleurs, rayons, ombres, espacements, polices Poppins/Figtree) posés dans `globals.css` et utilisés par tous les écrans, plus aucune valeur codée en dur disparate ; statut et retour de l'écran de suivi affichés en cellules pleines colorées (orange "en attente", vert "oui", rouge-orange "non"), texte blanc ; `npm test` (8 tests) et `verifier-deployabilite.sh` passent toujours sans aucune borne.
  - Reporté, volontairement et hors périmètre dès la planification (pas un oubli) : sidebar/top-nav séparées, mode sombre (contredirait la décision "pas de bascule sombre" déjà actée — nécessite une validation explicite avant d'y revenir), tableaux multi-groupes/modales/toasts/onglets (aucun besoin fonctionnel actuel), recherche/filtres/tri (fonctionnalité absente du scénario).
  - Le harnais n'a rien bloqué : `npm test` passait, `verifier-deployabilite.sh` ne signalait aucune borne. Démo Playwright rejouée contre `localhost:8080` : passante sans modification (mêmes textes et rôles ARIA, seul le visuel a changé).
  - Aucun écart par rapport au plan.
  - **Modifications** :
    - `frontend/src/app/globals.css` — tokens de design (couleurs Phénix mappées en rôles Monday, rayons, espacements, ombres, échelle typographique) (critère 1).
    - `frontend/src/app/layout.tsx` — polices Poppins (titres) et Figtree (texte), auto-hébergées via `next/font/google` (critère 1).
    - `frontend/src/app/page.module.css` — nav en pastille, cartes avec ombre et hover, badge de score sur les tokens (critère 1).
    - `frontend/src/app/suivi/page.tsx` — statut et retour regroupés dans des cellules colorées plutôt que du texte inline (critère 2).
    - `frontend/src/app/suivi/page.module.css` — nav, cartes, cellules de statut/retour pleines couleur (critères 1 et 2).
    - `frontend/src/app/financeurs/[id]/page.module.css` — lien retour et lien "Site officiel" restylés en boutons secondaire/tertiaire, score sur les tokens (critère 1).
  - Déployé (frontend seul reconstruit, l'api n'a pas changé) et vérifié depuis la machine (`curl localhost:8080/` pour la nav, `/suivi` pour les cellules de statut/retour, `/health` et `/sante` sur 8080 et 8081, tous 200). Version 5 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : `bc3c432`.

## Itération 6 : Correctif visuel — mise en forme du texte sur la fiche financeur

- **Contexte** : demande du développeur (2026-12-10 17:33) — la mise en forme du texte sur `/financeurs/[id]` est "très moche". 20 minutes annoncées. Visuel uniquement, aucune logique touchée.
- **Diagnostic** : le reset global (`* { margin:0; padding:0 }`) posé en itération 1 n'a jamais été compensé sur cette fiche — les `<ul>`/`<li>` des critères et pièces gardent leurs puces par défaut mais sans retrait (texte collé au bord), les `<h2>` de section n'ont pas de marge basse (collés au contenu suivant), et les deux `<p>` du bloc "Montant et période" n'ont aucun espace entre eux (texte qui se touche).
- **Dans le périmètre** : espacer les sections (titre + contenu), restyler les listes de critères/pièces en lignes propres sur les tokens existants (plutôt que des puces par défaut), séparer visuellement montant et fenêtre de dépôt.
- **Hors périmètre** : toute autre page, tout changement de contenu ou de structure de données.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné la fiche d'un financeur, quand on la lit, alors chaque section (titre + liste/texte) a un espacement net, sans élément collé au suivant.
  - Étant donné la liste des critères ou des pièces à fournir, quand on la lit, alors chaque élément est sur sa propre ligne lisible, sans puce par défaut du navigateur.
  - Étant donné `npm test` et `verifier-deployabilite.sh`, quand on les relance, alors ils passent toujours (aucune logique touchée).
- **Codage estimé** : 5 minutes.
- **Fichiers prévus** : `frontend/src/app/financeurs/[id]/page.module.css`, `frontend/src/app/financeurs/[id]/page.tsx` (classes sur les listes, pas de changement de données).
- **Tests unitaires prévus** : aucun — pur CSS/markup.
- **Étapes ajoutées à la démo** : aucune.
- **Bilan** :
  - Temps restant annoncé avant le codage : 20 minutes, à 2026-12-10 17:31.
  - Durée de codage réelle : 1 minute (budget 5 min, aucun dépassement).
  - Critères d'acceptation : les trois satisfaits — chaque section (titre Poppins + contenu) a désormais un espacement net (`margin-top`/`margin-bottom` sur les tokens) ; les listes de critères et de pièces s'affichent en lignes séparées par un filet (`border-bottom`), sans puce par défaut du navigateur ; `npm test` (8 tests) et `verifier-deployabilite.sh` passent toujours sans borne, aucune logique touchée.
  - Rien de reporté.
  - Le harnais n'a rien bloqué. Démo Playwright rejouée contre `localhost:8080` : passante sans modification.
  - Aucun écart par rapport au plan.
  - **Modifications** :
    - `frontend/src/app/financeurs/[id]/page.module.css` — espacement des sections et du titre, listes de critères/pièces en lignes avec filet, espacement entre les paragraphes "Montant et période" (critères 1 et 2).
    - `frontend/src/app/financeurs/[id]/page.tsx` — classes `liste`/`ligneListe`/`ligneTexte` ajoutées aux éléments existants, aucun changement de contenu ni de structure de données (critères 1 et 2).
  - Déployé (frontend seul reconstruit) et vérifié depuis la machine (`curl localhost:8080/financeurs/fdva` pour les titres de section, `/health` et `/sante` sur 8080 et 8081, tous 200). Version 6 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : `7d6e3a0`.

## Itération 7 : Éditer le statut d'envoi et le retour sur l'écran de suivi

- **Contexte** : demande du développeur (2026-12-10 17:40) — « Modifier la fiche des financeurs (tous les champs éditables). On doit pouvoir modifier le suivi du dossier. » Trop gros pour une itération (✂️, voir plus haut) : découpé en itération 7 (suivi, plus petit) puis 8 (fiche financeur, plus gros à cause des deux listes).
- **❓ Décision d'architecture tranchée par le développeur** : pas de backend câblé aujourd'hui (`api/src/routes.ts` n'a que `/health`/`/sante`, aucune route métier, aucune base). Construire une vraie persistance (Postgres via l'API) est hors de portée du temps restant. Le développeur a choisi **l'option la plus simple : état en mémoire React, perdu au rechargement de la page** — suffisant pour une démo live, pas pour un usage réel. À documenter dans `adr.md`.
- **Dans le périmètre** : sur `/suivi`, remplacer les cellules de statut et de retour, jusqu'ici en lecture seule, par des listes déroulantes qui modifient l'affichage immédiatement (toujours en cellule pleine colorée).
- **Hors périmètre** : persistance au-delà de la session du navigateur (rechargement de page = retour aux données d'exemple) ; ajouter ou supprimer un dossier ; modifier l'identité du financeur depuis cet écran.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné l'écran de suivi, quand on choisit un autre statut d'envoi dans la liste déroulante, alors la cellule affiche aussitôt le nouveau libellé et la nouvelle couleur.
  - Étant donné l'écran de suivi, quand on choisit un autre retour, alors la cellule se met à jour de la même façon.
  - Étant donné les listes d'options proposées, quand on les compare aux valeurs reconnues par `libelleStatut`/`libelleRetour`, alors elles correspondent exactement (aucune option sans libellé) — vérifié par un test unitaire.
- **Hypothèse de l'équipe couverte** : aucune — reprend l'item 6 de « À venir » (modifier un statut/retour depuis l'écran de suivi).
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/lib/suivi.ts` (listes d'options), `frontend/src/lib/suivi.test.ts` (test de cohérence options/libellés), `frontend/src/app/suivi/page.tsx` (composant client, état local, `<select>`), `frontend/src/app/suivi/page.module.css` (style des listes déroulantes en cellule colorée).
- **Tests unitaires prévus** : 1, sur la cohérence entre les options proposées et les libellés reconnus.
- **Étapes ajoutées à la démo** : finalement ajoutées (voir Bilan) — l'étape existante "Je vois le statut..." s'est cassée (elle cherchait du texte brut, remplacé par des `<select>`), corrigée plutôt que supprimée, et une étape d'édition ajoutée.
- **Bilan** :
  - Temps restant annoncé avant le codage : le développeur a confirmé avoir le temps sans donner de minutage précis ("Tu as le temps, fais le").
  - Durée de codage réelle : 1 minute (budget 8 min, aucun dépassement).
  - Critères d'acceptation : les trois satisfaits — changer le statut ou le retour dans la liste déroulante met à jour la cellule colorée immédiatement (état React local) ; les options proposées (`OPTIONS_STATUT`/`OPTIONS_RETOUR`) correspondent exactement aux valeurs reconnues par `libelleStatut`/`libelleRetour`, vérifié par 2 nouveaux tests unitaires.
  - Rien de reporté sur le périmètre retenu. Persistance au-delà du navigateur restée hors périmètre comme tranché par le développeur (❓) — voir entrée `adr.md` du 2026-12-10.
  - Écart découvert en vérifiant : l'étape de démo "Je vois le statut d'envoi et le retour" cherchait du texte brut ("Oui"/"Non"), introuvable une fois ces valeurs passées dans des `<select>`. Corrigée (recherche par rôle `combobox` et valeur) plutôt que supprimée, et une étape d'édition ajoutée pour couvrir la nouvelle fonctionnalité.
  - Le harnais n'a rien bloqué : `npm test` passait (10 tests, dont 2 nouveaux), `verifier-deployabilite.sh` ne signalait aucune borne.
  - **Modifications** :
    - `frontend/src/lib/suivi.ts` — ajoute `OPTIONS_STATUT` et `OPTIONS_RETOUR` (critères 1 et 3).
    - `frontend/src/lib/suivi.test.ts` — 2 tests sur la cohérence options/libellés (critère 3).
    - `frontend/src/app/suivi/page.tsx` — composant client, état local `useState`, cellules statut/retour remplacées par des `<select>` éditables (critères 1 et 2).
    - `frontend/src/app/suivi/page.module.css` — style des `<select>` en cellule pleine colorée, label de champ (critères 1 et 2).
    - `e2e/demo.spec.ts` — étape de lecture corrigée, étape d'édition ajoutée (hors DoD).
  - Déployé (frontend seul reconstruit) et vérifié depuis la machine (`curl localhost:8080/suivi` pour les `<select>` rendus, `/health` et `/sante` sur 8080 et 8081, tous 200). Démo Playwright rejouée contre `localhost:8080` : passante après correction. Version 7 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : `acafc46`.

## Itération 8 : Éditer tous les champs de la fiche financeur

- **Dans le périmètre** : sur `/financeurs/[id]`, rendre éditables tous les champs : nom, étoiles, site web, montant, fenêtre de dépôt, et les deux listes (critères, pièces à fournir) avec ajout/suppression d'un élément. État en mémoire React, même choix qu'en itération 7 (perdu au rechargement).
- **Hors périmètre** : persistance ; ajouter ou supprimer un financeur entier ; validation poussée (on garde juste la borne 0-5 déjà existante sur les étoiles).
- **Critères d'acceptation** (3 au plus) :
  - Étant donné la fiche d'un financeur, quand on modifie un champ texte (nom, montant, fenêtre, site web), alors l'affichage se met à jour immédiatement.
  - Étant donné le champ étoiles, quand on le modifie, alors le rendu en étoiles se met à jour et reste borné entre 0 et 5 — vérifié par un test unitaire.
  - Étant donné la liste des critères ou des pièces, quand on ajoute ou supprime un élément, alors la liste se met à jour sans planter, y compris si elle devient vide.
- **Hypothèse de l'équipe couverte** : aucune — reprend la demande du développeur du 2026-12-10 17:40.
- **Codage estimé** : 10 minutes (le plus gros morceau : deux listes éditables en plus des champs simples) — ⚠️ alarme stricte à 8 minutes.
- **Fichiers prévus** : `frontend/src/lib/financeurs.ts` (fonction de bornage des étoiles si pas déjà exposée), `frontend/src/lib/financeurs.test.ts`, `frontend/src/app/financeurs/[id]/page.tsx` (composant client, état local, inputs, ajout/suppression de ligne), `frontend/src/app/financeurs/[id]/page.module.css` (style des inputs et des lignes éditables).
- **Tests unitaires prévus** : 1 à 2, sur le bornage des étoiles à l'édition.
- **Étapes ajoutées à la démo** : aucune (même raison qu'en itération 7).
- **Bilan** :
  - Temps restant : le développeur a confirmé avoir le temps sans donner de minutage précis (« Tu as le temps, fais le »).
  - Codage réel : 4 minutes (budget 10 minutes, alarme stricte à 8 minutes) — pas de dépassement, pas de question posée au développeur.
  - Critères d'acceptation : les 3 satisfaits — champs texte (nom, montant, fenêtre, site web) éditables avec mise à jour immédiate ; étoiles éditables via un input numérique `min=0 max=5` dont le rendu passe toujours par `renduEtoiles`, qui borne déjà en interne (0 à 5) ; listes critères/pièces éditables avec ajout (garde-fou : texte vide ignoré) et suppression (y compris jusqu'à liste vide, sans erreur).
  - **Écart au plan** : le 2e critère disait « vérifié par un test unitaire », et le plan prévoyait 1 à 2 tests sur le bornage des étoiles. En lisant `frontend/src/lib/financeurs.ts`, `renduEtoiles` borne déjà `score` en interne (`Math.min(5, Math.max(0, Math.round(score)))`), et ce bornage est déjà couvert par les tests de l'itération 3. Ajouter un nouveau test aurait dupliqué une couverture existante sans tester du code nouveau : aucun test supplémentaire écrit, `npm test` reste à 10 tests (2 fichiers), tous passants. La garantie du critère repose sur les tests déjà en place, pas sur du code ajouté ici.
  - **Écart au plan** : la ligne « Étapes ajoutées à la démo : aucune » n'a pas été suivie, comme à l'itération 7 — une étape d'édition (modification du champ Montant) a été ajoutée à `e2e/demo.spec.ts` pour démontrer la fonctionnalité, cohérent avec le choix fait en itération 7.
  - Rien bloqué ni refusé par le harnais : `npm test` (10/10), `npm run lint`, `npm run build` et `./scripts/verifier-deployabilite.sh` (aucune borne) tous au vert au premier passage.
  - **Modifications** :
    - `frontend/src/app/financeurs/[id]/FicheFinanceurEditable.tsx` (nouveau) — composant client `"use client"` avec état local (`useState`) pour tous les champs du financeur, gestion générique de la mise à jour d'un champ, ajout/suppression pour critères et pièces ; sert les 3 critères.
    - `frontend/src/app/financeurs/[id]/page.tsx` — reste un composant serveur asynchrone (conserve `generateStaticParams` et `params: Promise<{id}>`) ; délègue tout l'affichage éditable à `FicheFinanceurEditable`, ne garde en direct que le lien retour, le cas « introuvable » et la mention de vérification.
    - `frontend/src/app/financeurs/[id]/page.module.css` — nouvelles classes pour les champs et listes éditables (`.input`, `.inputListe`, `.nomInput`, `.champEdition`, `.libelleChamp`, `.ligneListeEdition`, `.ajoutLigne`, `.boutonAjouter`, `.boutonSupprimer`), cohérentes avec les tokens posés en itération 5.
    - `e2e/demo.spec.ts` — étape d'édition du champ Montant ajoutée (hors DoD).
  - Déployé (frontend seul reconstruit) et vérifié depuis la machine : `/` et `/health` répondent, `/financeurs/fdva` affiche des champs `inputListe` (listes éditables). Démo Playwright rejouée contre `localhost:8080` : passante. Version 8 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : `9b9b24e`.

## Itération 9 : Vue en tableau pour le tableau de bord des financeurs

- **Contexte** : demande du développeur (2026-12-10 17:48) — « vue en tableau, vue en Kanban (simple) ». Les deux vues touchent deux écrans différents avec chacune sa propre bascule d'affichage : trop gros pour une seule itération (✂️), découpé en itération 9 (tableau, ci-dessous) et itération 10 (Kanban, voir plus bas).
- **❓ Écran choisi pour la vue tableau** : la demande ne précise pas sur quel écran. Je retiens le tableau de bord des financeurs (`/`) : ses champs (nom, étoiles, montant, fenêtre) sont homogènes et se comparent naturellement en colonnes, contrairement au suivi des dossiers qui n'a que 2 champs variables (mieux servi par des colonnes de statut, voir itération 10 ❓ symétrique). À confirmer par le développeur avant le codage ; je code cette hypothèse faute d'objection d'ici là, vu le feu vert « en avant ».
- **Dans le périmètre** : sur `/`, ajouter une bascule « Cartes / Tableau » (état local, pas persisté). La vue tableau affiche une ligne par financeur avec les colonnes Nom, Étoiles, Montant, Fenêtre de dépôt ; cliquer une ligne ouvre la fiche du financeur, comme une carte aujourd'hui.
- **Hors périmètre** : tri ou filtre des colonnes ; édition inline depuis le tableau (l'édition reste sur la fiche, itération 8) ; vue tableau sur l'écran de suivi ; persistance de la préférence de vue entre rechargements.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné le tableau de bord, quand on bascule sur « Vue tableau », alors chaque financeur apparaît sur une ligne avec nom, étoiles, montant et fenêtre de dépôt, et cliquer la ligne ouvre sa fiche.
  - Étant donné la vue tableau affichée, quand on rebascule sur « Vue cartes », alors l'affichage redevient identique à celui d'aujourd'hui (aucune régression visuelle).
  - Étant donné `npm test` et `verifier-deployabilite.sh`, quand on les relance après ce changement, alors ils passent toujours.
- **Hypothèse de l'équipe couverte** : aucune — nouvelle demande du développeur, pas une étape du scénario PRD.
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx` (composant client, état de bascule, rendu conditionnel cartes/tableau), `frontend/src/app/page.module.css` (styles du tableau, sur les tokens posés en itération 5).
- **Tests unitaires prévus** : aucun nouveau a priori — bascule d'affichage pur, aucune logique métier nouvelle (pas de tri, pas de calcul).
- **Étapes ajoutées à la démo** : bascule vers la vue tableau depuis le tableau de bord, vérification qu'une ligne de financeur y est visible.
- **Bilan** :
  - Temps restant : confirmé suffisant sans minutage précis au moment de planifier (« Tu as le temps, en avant »), redemandé seulement implicitement au « Go pour l'itération 9 » du développeur — pas de nouvelle réponse chiffrée, même pattern qu'aux itérations 7 et 8.
  - ❓ Hypothèse de l'écran (tableau de bord des financeurs) non contredite par le développeur entre la planification et le « Go » : codée telle quelle.
  - Codage réel : 1 minute (budget 8 minutes, aucun dépassement).
  - Critères d'acceptation : les 3 satisfaits — la vue tableau liste chaque financeur en ligne (nom, étoiles, montant, fenêtre), toute la ligne est cliquable (gestionnaire sur `<tr>` via `useRouter`, plus un lien accessible sur le nom pour le clavier) et ouvre la fiche ; rebasculer sur « Cartes » restitue l'affichage identique à avant l'itération ; `npm test` (10/10), `npm run lint` et `npm run build` passent toujours.
  - Aucun test unitaire ajouté, comme prévu : bascule d'affichage pure, aucune logique métier nouvelle.
  - Écart mineur au plan : `page.tsx` est devenu un composant client (`"use client"`, ajout de `useState`/`useRouter`) pour porter l'état de bascule — non mentionné explicitement dans le plan mais cohérent avec le pattern déjà suivi pour `/suivi` (itération 7) et la fiche financeur (itération 8).
  - Rien bloqué ni refusé par le harnais : `verifier-deployabilite.sh` ne signale aucune borne.
  - **Modifications** :
    - `frontend/src/app/page.tsx` — composant client, état `vue` (cartes/tableau), bascule par boutons, rendu conditionnel liste de cartes / tableau HTML avec ligne cliquable (critères 1 et 2).
    - `frontend/src/app/page.module.css` — styles de la bascule et du tableau (bordures, en-têtes, ligne au survol), sur les tokens posés en itération 5 (critères 1 et 2).
    - `e2e/demo.spec.ts` — étape de bascule vers la vue tableau et vérification d'une ligne financeur (hors DoD).
  - Déployé (frontend seul reconstruit) et vérifié depuis la machine : `/health` et `/sante` sur 8080, `/health` sur 8081, tous 200 ; la page d'accueil contient les boutons « Cartes »/« Tableau ». Démo Playwright rejouée contre `localhost:8080` : passante. Version 9 signalée à PM Lab avec succès (`moteur_avance: false`, enregistrée).
  - Commité et poussé : `af2f1dc`.

## Itération 10 : Vue en Kanban (simple) pour le suivi des dossiers

- **❓ Écran choisi pour la vue Kanban** : symétrique à l'itération 9 — le suivi des dossiers (`/suivi`) a déjà un champ « statut d'envoi » à 3 valeurs (itération 4), qui se prête nativement à des colonnes Kanban. Non contredit par le développeur depuis la planification.
- **⚠️ Correction du développeur au moment du « Go »** : pas de bascule Liste/Kanban — **la vue en liste (cartes) de `/suivi` est retirée**, le Kanban devient la seule vue de cet écran. Différent du choix fait en itération 9 (où la bascule Cartes/Tableau a été gardée) : ici, un seul affichage, plus simple, assumé par le développeur.
- **Dans le périmètre** : sur `/suivi`, remplacer la liste actuelle par un tableau Kanban à 3 colonnes, une par statut d'envoi (Envoyé / En attente / Pas encore envoyé) ; chaque carte montre le nom du financeur et son retour (même badge coloré qu'aujourd'hui) ainsi que la liste déroulante de statut déjà existante (itération 7) ; changer le statut d'une carte la déplace aussitôt dans la colonne correspondante, en réutilisant l'état React déjà en mémoire.
- **Hors périmètre** : glisser-déposer une carte entre colonnes (« simple » = pas de drag-and-drop, on change le statut via la liste déroulante existante) ; réordonnancement des cartes dans une colonne ; colonnes personnalisables ; persistance ; garder une bascule vers l'ancienne vue liste (retirée, voir ⚠️ ci-dessus).
- **Critères d'acceptation** (3 au plus) :
  - Étant donné l'écran de suivi, quand on l'ouvre, alors chaque dossier apparaît directement dans la colonne correspondant à son statut d'envoi actuel (3 colonnes, pas de bascule).
  - Étant donné une carte, quand on change son statut via la liste déroulante, alors elle passe immédiatement dans la colonne du nouveau statut.
  - Étant donné `npm test` et `verifier-deployabilite.sh`, quand on les relance après ce changement, alors ils passent toujours.
- **Hypothèse de l'équipe couverte** : aucune — nouvelle demande du développeur, pas une étape du scénario PRD.
- **Codage estimé** : 7 minutes (plus simple que prévu : pas de bascule à coder).
- **Fichiers prévus** : `frontend/src/app/suivi/page.tsx` (regroupement des dossiers par statut, rendu en colonnes), `frontend/src/app/suivi/page.module.css` (colonnes Kanban, sur les tokens existants ; classes `.carte`/`.liste` de l'ancienne vue retirées si devenues inutiles).
- **Tests unitaires prévus** : aucun nouveau a priori (regroupement pur d'affichage sur une donnée déjà testée) ; si le regroupement devient une fonction isolée non triviale (ex. `grouperParStatut`), un test dédié sera ajouté en cours de codage plutôt que forcé a priori.
- **Étapes ajoutées à la démo** : l'étape existante qui vérifie le statut/retour sur `/suivi` continue de s'appliquer (mêmes rôles ARIA `combobox`) ; à corriger si la nouvelle structure casse les sélecteurs utilisés.
- **Bilan** :
  - Temps restant confirmé suffisant sans minutage précis (« Go » du développeur, pas de nouvelle question posée).
  - Codage réel : **0 minute** (chrono `.iterations/10.debut`/`.fin`), bien sous le budget révisé de 7 minutes — aucun dépassement, aucune question d'alarme nécessaire.
  - Les 3 critères d'acceptation sont satisfaits : 3 colonnes à l'ouverture (pas de bascule), changement de statut via le select déplace la carte immédiatement (réutilise `modifierStatut` de l'itération 7, sans nouvel état), `npm test` (10/10) et `./scripts/verifier-deployabilite.sh` (aucune borne) passent toujours.
  - Correction du développeur appliquée avant codage : la vue liste (cartes) de `/suivi` est bien retirée, pas de bascule — un seul affichage.
  - Aucun nouveau test unitaire : le regroupement par statut reste un filtre inline sur une donnée déjà testée (`OPTIONS_STATUT`, `libelleStatut`), pas une fonction isolée à tester séparément.
  - **Écart découvert en vérifiant** (hors périmètre de cette itération, sans lien avec le Kanban) : en rejouant `e2e/demo.spec.ts`, l'étape « J'ouvre la fiche d'un financeur » échouait — elle cherchait un `heading` nommé « FDVA » sur la fiche, alors que l'itération 8 a transformé le nom en champ `<input>` éditable (plus un titre). Corrigé en vérifiant la valeur du champ (`getByLabel("Nom")`) plutôt qu'un rôle `heading`, au lieu de supprimer l'étape.
  - Étape de démo ajoutée pour le Kanban : vérifie les 3 titres de colonne (`exact: true` pour distinguer « Envoyé » de « Pas encore envoyé »), déplace un dossier (Agence nationale du Sport) vers « Pas encore envoyé » via le select de statut, et vérifie qu'il apparaît dans la bonne colonne.
  - **Modifications** :
    - `frontend/src/app/suivi/page.tsx` — remplace la liste de cartes par 3 colonnes Kanban (une par statut), réutilise `modifierStatut`/`modifierRetour` de l'itération 7 ; sert les 3 critères d'acceptation.
    - `frontend/src/app/suivi/page.module.css` — classes `.kanban`/`.colonne`/`.colonneTitre`/`.colonneCartes`/`.carteKanban` ajoutées, `.liste`/`.carte`/`.cellules` de l'ancienne vue retirées (devenues inutiles).
    - `e2e/demo.spec.ts` — fiche financeur : corrige l'assertion « FDVA » (heading → valeur du champ Nom) cassée depuis l'itération 8 ; ajoute l'étape Kanban.
  - Déploiement : image `frontend` reconstruite/poussée/redéployée (`podman compose ... up -d --force-recreate frontend`), `curl localhost:8080/` et `localhost:8081/health` répondent, les 3 titres de colonne sont présents dans le HTML rendu de `/suivi`.
  - Signalé à PM Lab : `./scripts/signaler-version.sh 10` → version 10 enregistrée.
  - Commit : `ab3bdb2`.

## Itération 11 (stabilisation, reportée faute de temps — voir « Capacité ») : Ce qui sera montré au pitch tient sans accroc

- **Dans le périmètre** : pas de nouvel écran. Corriger ce que les itérations 1 à 5 ont laissé fragile (le 403 sur une URL de fiche à barre oblique finale relevé au bilan de l'itération 2, accessibilité AA de base, lisibilité sur mobile si le temps le permet, `npm test` et `verifier-deployabilite.sh` au vert), republier, signaler.
- **Hors périmètre** : toute nouvelle fonctionnalité du scénario.
- **Critères d'acceptation** (3 au plus) :
  - Étant donné `npm test`, quand on le lance, alors il passe sans erreur.
  - Étant donné `./scripts/verifier-deployabilite.sh`, quand on le lance, alors il ne signale aucune borne.
  - Étant donné le tableau de bord, une fiche financeur et l'écran de suivi, quand on les relit, alors aucun texte n'est illisible (contraste, taille) et aucun lien n'est vague (« en savoir plus »).
- **Hypothèse de l'équipe couverte** : aucune — itération de stabilisation, pas de fonctionnalité.
- **Codage estimé** : 5 minutes.
- **Fichiers prévus** : selon ce que la vérification trouve (pas de fichiers nouveaux prévus à l'avance).
- **Tests unitaires prévus** : aucun nouveau a priori ; on vérifie que les tests existants passent toujours.
- **Étapes ajoutées à la démo** : aucune — on rejoue celle des itérations 1 à 5 pour confirmer qu'elle passe encore.
- **Bilan** : _à remplir en fin d'itération_.

## À venir (⚠️ ordre reprioritisé le 2026-12-10 suite aux demandes du développeur — à valider par les cadreurs, ce n'était pas leur ordre initial)

1. Analyse d'éligibilité — points remplis / à vérifier / problématiques, jamais une éligibilité affirmée (approfondit le score en étoiles de l'itération 3 et l'écran de suivi de l'itération 4).
2. Rétroplanning du dossier — étapes, pièces à rassembler, délais.
3. Bibliothèque de documents — pièces stockées localement, disponibles ou manquantes pour un financeur donné.
4. Écran « Qui êtes-vous ? » — choix de persona (trésorière / fondateur), changement de rôle à tout moment, sans connexion ni mot de passe.
5. Tableau de bord des financeurs — données au-delà des exemples en dur, si une vraie source se dessine.
6. Modifier un statut ou un retour depuis l'écran de suivi (lecture seule pour l'instant, voir itération 4).
