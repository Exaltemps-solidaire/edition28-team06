# Architecture Decision Record (ADR)

Journal des décisions d'architecture prises pendant le hackathon (dépendance nouvelle, stockage, pattern structurant).

Une entrée par décision, ajoutée à la fin, au format :

```
### AAAA-MM-JJ — <titre court>

- **Décision** : ce qui a été choisi
- **Contexte** : le problème à résoudre
- **Alternatives envisagées** : les autres options, et pourquoi elles sont écartées
- **Conséquences** : les compromis acceptés
```

Le fichier est un journal : on ajoute, on ne réécrit pas. Pour revenir sur une décision, une nouvelle entrée le dit explicitement.

---

## Décisions

### 2026-12-10 — Édition des fiches financeur et du suivi : état en mémoire, pas de backend

- **Décision** : les champs de la fiche financeur et le statut/retour de l'écran de suivi deviennent éditables via un état React local (`useState`), sans aucune persistance : un rechargement de page revient aux données d'exemple codées en dur.
- **Contexte** : demande du développeur de rendre ces écrans éditables. L'API (`api/src/routes.ts`) n'a aujourd'hui aucune route métier ni connexion base de données ; le front est un export statique Next.js (`output: "export"`).
- **Alternatives envisagées** : (1) `localStorage` — conserve les modifications dans le navigateur entre rechargements, écarté car non demandé explicitement et ajoute une surface à tester pour peu de bénéfice dans le temps restant ; (2) vraie persistance via Postgres et l'API — écartée, demande de câbler un schéma, des routes et des appels fetch, plusieurs itérations hors de portée du temps restant.
- **Conséquences** : la fonctionnalité est démontrable en direct mais pas utilisable en pratique par l'association (toute modification est perdue au rechargement, et propre à l'onglet qui l'a faite). À documenter clairement dans la démo au pitch pour ne pas laisser croire à une sauvegarde réelle.
