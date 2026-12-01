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
---
```

Puis le texte, avec titres de niveau 2 et 3, références et note d'assistance IA lorsque pertinente. Les sujets autorisés sont définis dans src/lib/topics.ts. Les statuts draft et archived sont exclus du catalogue, mais leurs fichiers restent publics sur GitHub. Les informations non destinées au public doivent rester hors de ce dépôt. Le statut published est nécessaire pour afficher un article.

Les identifiants optionnels `concepts` relient un article aux concepts contrôlés de `src/lib/knowledge.ts`. Vérifier que le contenu traite réellement chaque concept indiqué. Un nouveau concept ou lien pédagogique doit être validé éditorialement ; les prérequis conseillés ne doivent pas former de cycles.

## Publication

1. Vérifier les sources, les doublons, la confidentialité et les droits.
2. Créer une branche, ajouter le fichier et ouvrir une pull request.
3. Vérifier les métadonnées, la compilation, la lecture sur mobile et la prévisualisation de déploiement.
4. Fusionner après validation éditoriale. Vérifier la page publique, l'index et le RSS.
5. Pour archiver, modifier le statut à archived.

Le rendu accepte Markdown et GFM, sans exécution de MDX ni HTML brut. Les exemples de code sont du texte. Les images doivent être optimisées et leurs droits documentés.

La licence des articles reste à confirmer séparément de MIT avant la première publication. Une interface CMS dédiée, authentifiée et compatible GitHub pourra être évaluée après validation du socle.
