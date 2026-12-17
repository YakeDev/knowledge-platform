---
title: "ATLAS — Héberger plusieurs applications sur un VPS"
description: "Isoler les applications hébergées sur un VPS et évaluer la capacité du serveur pendant les pics."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [coolify, docker, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://coolify.io/docs/
---

## Objectif

Séparer domaines, réseaux, données et identifiants des applications, puis mesurer la marge de ressources du VPS pendant les pics.

## Architecture cible
Un proxy public distribue les requêtes vers des services distincts. Chaque projet possède ses variables, réseaux et données. Les bases restent privées. Cette architecture est une cible, non un déploiement attesté.
## Capacité
```bash
free -h
df -h
sudo docker stats --no-stream
sudo docker system df
```
Mesurer les pics de build et de trafic, pas seulement l'inactivité. Réserver de la marge pour le système et les sauvegardes. Fixer des limites compatibles avec les applications ; un dépassement mémoire peut provoquer un arrêt OOM.
## Isolation et exploitation
Séparer les identifiants et les volumes, éviter les montages croisés, attribuer un domaine à chaque service et documenter les dépendances. Prévoir des fenêtres de maintenance et des sauvegardes par application. Un VPS unique reste un point de défaillance commun. Les clients mutuellement non fiables peuvent nécessiter des VM séparées.
## Exercice corrigé
Pourquoi ne pas attribuer arbitrairement toute la RAM à chaque conteneur ? Les pics peuvent se cumuler. Un projet distinct suffit-il à garantir l'isolation forte entre clients ? Non.

## Référence

https://coolify.io/docs/

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
