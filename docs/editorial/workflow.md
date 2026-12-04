# Flux éditorial

Le dépôt est la source de vérité. Pour cette première version, GitHub sert d'interface d'administration authentifiée : création et modification de fichiers, prévisualisation Markdown, branches, pull requests et historique. Aucun endpoint d'administration public n'est exposé. Ne pas stocker de secrets ni de contenus confidentiels, même dans un brouillon du dépôt public.

## Format

Un fichier Markdown dans `content/articles/<slug>.md`, avec en-tête YAML :

```yaml
---
title: "Titre"
description: "Résumé autonome"
date: "2026-12-01"
topic: computer-science
level: Fondamental
tags: [algorithmes]
concepts: [algorithms, binary-search]
status: draft
aiAssisted: true
sources:
  - https://example.org/reference
---
```

Puis le texte, avec titres de niveau 2 et 3, références et note d'assistance IA lorsque pertinente. Les sujets autorisés sont définis dans src/lib/topics.ts. Les statuts draft et archived sont exclus du catalogue, mais leurs fichiers restent publics sur GitHub. Les informations non destinées au public doivent rester hors de ce dépôt. Le statut published est nécessaire pour afficher un article.

Les identifiants optionnels `concepts` relient un article aux concepts contrôlés de `src/lib/knowledge.ts`. Vérifier que le contenu traite réellement chaque concept indiqué. Un nouveau concept ou lien pédagogique doit être validé éditorialement ; les prérequis conseillés ne doivent pas former de cycles.

## Contrôles automatiques

La commande npm run content:check, intégrée à GitHub Actions, valide également les brouillons (sans les exposer dans le catalogue), les statuts, la déclaration d'assistance IA, les URL de références et les doublons de titres. Elle exige une licence explicite pour published. Elle ne garantit pas la qualité scientifique, la validité en ligne des liens ni la titularité des droits : ces contrôles restent éditoriaux.

Le dépôt GitHub étant public, les brouillons qui y sont déposés sont consultables sur GitHub, même s'ils ne paraissent pas sur YAKEDEV.

## Publication

1. Vérifier les sources, les doublons, la confidentialité et les droits.
2. Créer une branche, ajouter le fichier et ouvrir une pull request.
3. Vérifier les métadonnées, la compilation, la lecture sur mobile et la prévisualisation de déploiement.
4. Fusionner après validation éditoriale. Vérifier la page publique, l'index et le RSS.
5. Pour archiver, modifier le statut à archived.

Le rendu accepte Markdown et GFM, sans exécution de MDX ni HTML brut. Les exemples de code sont du texte. Les images doivent être optimisées et leurs droits documentés.

La licence des articles reste à confirmer séparément de MIT avant la première publication. Une interface CMS dédiée, authentifiée et compatible GitHub pourra être évaluée après validation du socle.

## Administration et prochaine décision

GitHub reste l'administration authentifiée disponible : édition, prévisualisation Markdown, branches, pull requests et historique. L'intégration Keystatic en mode GitHub nécessite une application GitHub dédiée et des secrets d'environnement, avec validation de compatibilité Next.js 16 / React 19. Ne pas ajouter un CMS non testé au site de production. Documentation : https://keystatic.com/docs/github-mode et https://keystatic.com/docs/installation-next-js. Aucune clé n'est stockée dans ce dépôt.

## Research Lab

Pour un travail de recherche ou d'expérimentation, utiliser la fiche optionnelle research décrite dans [Research Lab](../research-lab.md). Les états scientifiques ne remplacent pas les statuts éditoriaux. Les résultats doivent être étayés, attribués et expurgés des informations non publiques.

## Editorial Studio

Le nouvel éditeur intégré reste désactivé jusqu'à configuration d'une GitHub App privée. Voir [activation et limitations](studio.md). Les modifications sont proposées dans une PR ; GitHub reste la source de vérité et l'étape de fusion demeure distincte de la rédaction.

## Ordre des publications

Les listes publiques et le RSS sont triés par `publishedAt` décroissant (instant ISO 8601 UTC). La date éditoriale `date` reste affichée sans modification. À la première proposition de publication, le Studio renseigne automatiquement `publishedAt` côté serveur ; cet instant est conservé lors des modifications et de l'archivage. Pour une publication directe via GitHub, renseigner l'instant réel de publication ou de proposition, sans inventer de date ; pour un article historique, utiliser l'heure de fusion de la PR de publication vérifiée. La CI refuse les publications sans cet attribut. La recherche textuelle conserve la pertinence en premier, puis la date de publication à pertinence égale.
