---
title: "ATLAS — Sauvegardes, restauration et reprise après sinistre"
description: "Comprendre sauvegardes, restauration et reprise après sinistre et préparer une exploitation fiable."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [devops, linux, infrastructure, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://www.postgresql.org/docs/current/backup.html
---

## Objectifs de reprise
Le RPO définit la perte de données maximale acceptable exprimée en temps ; le RTO définit le délai cible de rétablissement. Une sauvegarde quotidienne ne garantit pas à elle seule un RPO de 24 heures si les tâches échouent.
## Stratégie
Inventorier bases, volumes, configurations, secrets et métadonnées de déploiement. Appliquer le principe 3-2-1 : trois copies au total, deux supports ou technologies distincts, une copie hors site. Chiffrer les sauvegardes et protéger séparément les clés.
## Laboratoire PostgreSQL
Sur une base de test avec un rôle autorisé :
```bash
umask 077
pg_dump -Fc atlas_demo > atlas-demo.dump
pg_restore --list atlas-demo.dump
sha256sum atlas-demo.dump
createdb atlas_restore_test
pg_restore --exit-on-error -d atlas_restore_test atlas-demo.dump
```
Adapter les paramètres de connexion et utiliser un nom de base inédit. Vérifier les données restaurées avec des requêtes fonctionnelles. Un checksum détecte certaines altérations, mais ne prouve pas la cohérence métier.
## Exercice corrigé
Un snapshot du VPS suffit-il si le compte fournisseur est compromis ? Non. Pourquoi chronométrer une restauration ? Pour comparer le RTO réel à l'objectif.

## Référence

https://www.postgresql.org/docs/current/backup.html

Rédaction assistée par IA. Les exercices non explicitement validés restent à réaliser.
