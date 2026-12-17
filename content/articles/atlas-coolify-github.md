---
title: "ATLAS — Intégrer GitHub à Coolify"
description: "Relier GitHub à Coolify avec des droits limités et vérifier la version réellement déployée."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [coolify, docker, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://coolify.io/docs/applications/sources/github/overview
---

## Objectif

Choisir un accès GitHub limité au besoin, puis vérifier que Coolify construit la branche et le commit attendus.

## Autorisations
Une GitHub App peut fournir un accès limité aux dépôts sélectionnés et des événements de déploiement. Une deploy key en lecture seule peut convenir à un dépôt unique. Ne pas utiliser un jeton personnel global par défaut.
## Procédure
Dans Coolify, configurer une source GitHub selon la documentation de la version installée. Pour une organisation, demander l'approbation de son administrateur si nécessaire. Sélectionner le dépôt, la branche et le répertoire de construction. Configurer les secrets dans la plateforme, jamais dans Git.
```bash
git remote -v
git branch --show-current
git rev-parse HEAD
```
Comparer le SHA du déploiement au commit attendu. Tester d'abord sur une branche de préproduction. Vérifier les événements webhook et les journaux de build si aucun déploiement ne démarre.
## Exercice corrigé
Pourquoi limiter l'application GitHub aux dépôts nécessaires ? Pour réduire l'impact d'une compromission. Une fusion sur main garantit-elle un déploiement réussi ? Non, les étapes de construction et de démarrage peuvent échouer.

## Référence

https://coolify.io/docs/applications/sources/github/overview

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
