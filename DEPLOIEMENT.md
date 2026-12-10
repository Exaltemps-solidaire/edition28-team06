# Déploiement

Phénix est un outil CRM lié à l'IA qui aide la trésorière de l'association Phénix
(sport adapté, Pays d'Aix) à repérer les financeurs pertinents et à préparer ses
dossiers de demande de subvention.

## Services

- `frontend/` : Next.js en export statique, servi par nginx sur le port 80 du
  conteneur (publié en 8080). **Service exposé au public.**
- `api/` : Node sans dépendance, écoute sur le port `PORT` (8081 par défaut,
  publié en 8081). Routes `/health` et `/sante` seulement pour l'instant.

## Services externes appelés

Aucun pour l'instant : l'itération 1 n'affiche que des financeurs d'exemple
codés en dur, aucun appel à une base de données, une IA ou un service tiers.

## Connu comme fragile ou inachevé

- Les données de financeurs sont codées en dur dans `frontend/src/app/page.tsx` :
  aucune persistance, aucune vraie recherche de financeurs.
- Pas de clic vers une fiche financeur ni de calcul de score (prévu à
  l'itération 2).
- Pas d'écran de choix de persona (« Qui êtes-vous ? »).

## Contact

Équipe : Équipe 06 (FNBWTD). Association : Phénix (voir `passation/` en local,
non commité).
