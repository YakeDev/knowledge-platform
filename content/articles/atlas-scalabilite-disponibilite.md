---
title: "ATLAS — Scalabilité et haute disponibilité"
description: "Comprendre scalabilité et haute disponibilité et préparer une exploitation fiable."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [devops, linux, infrastructure, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://sre.google/sre-book/availability-table/
---

## Deux axes
La scalabilité verticale augmente les ressources d'une machine ; l'horizontale ajoute des instances. La haute disponibilité vise la continuité malgré certaines pannes. Plusieurs conteneurs sur un seul VPS ne protègent pas contre sa disparition.
## Architecture progressive
Commencer avec un proxy et une application sur un VPS, des sauvegardes externes et des contrôles de santé. Lorsque les mesures le justifient, séparer la base, ajouter des instances applicatives sans état local indispensable et distribuer le trafic. Prévoir la réplication, le basculement et la cohérence des données.
## Objectifs mesurables
Un SLI mesure un comportement, un SLO fixe une cible et un SLA formalise un engagement. Sur 30 jours, 99,9 % de disponibilité temporelle représente environ 43,2 minutes d'indisponibilité autorisée ; les modalités réelles de mesure doivent être définies.
## Laboratoire de conception
Dessiner les dépendances et identifier les points uniques de panne : VPS, proxy, base, DNS, stockage, compte fournisseur. Pour chaque point, proposer une détection et une récupération. Tester les pannes uniquement en préproduction avec un plan de retour.
## Exercice corrigé
Deux réplicas sur le même hôte garantissent-ils la haute disponibilité ? Non. La réplication remplace-t-elle les sauvegardes ? Non, une suppression logique peut se propager.

## Référence

https://sre.google/sre-book/availability-table/

Rédaction assistée par IA. Les exercices non explicitement validés restent à réaliser.
