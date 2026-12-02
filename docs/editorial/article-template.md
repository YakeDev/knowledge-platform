# Modèle de préparation éditoriale

Ce fichier est un modèle de travail, pas une publication. Copier le front matter dans un fichier Markdown d'article uniquement après sélection d'un sujet pertinent.

```yaml
---
title: "Titre précis"
description: "Résumé autonome"
date: "AAAA-MM-JJ"
topic: computer-science
level: Fondamental
tags: [algorithmes]
concepts: [algorithms]
status: draft
aiAssisted: true
sources:
  - https://example.org/reference
---
```

Le lien d'exemple doit être remplacé par une source réelle. Pour un article publié, le champ license doit contenir une licence explicitement autorisée et `publishedAt` doit indiquer l’heure de publication au format UTC ISO 8601 (ex. `2026-12-02T15:30:00Z`). Ne jamais ajouter un contenu privé au dépôt public.

## Liste de contrôle

- Sujet réellement issu d'une question, lecture, expérience ou recherche.
- Sources primaires vérifiées et liens valides.
- Aucun secret, renseignement personnel ou contenu confidentiel.
- Exemples reproductibles et résultats d'expérimentation attribués correctement.
- Titres H2 et H3, code clôturé avec indication du langage.
- Texte alternatif pour les images, droits vérifiés, taille optimisée.
- Références et note transparente d'assistance rédactionnelle IA.
- Recherche de doublons, vérification de la licence et statut de publication.
- Prévisualisation, tests de compilation et contrôle du rendu mobile.
