---
title: "ATLAS — Optimisation des performances et des coûts"
description: "Comprendre optimisation des performances et des coûts et préparer une exploitation fiable."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [devops, linux, infrastructure, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://man7.org/linux/man-pages/man8/vmstat.8.html
---

## Mesurer avant d'optimiser
Identifier la ressource limitante et mesurer une référence. La latence réseau, les requêtes SQL, le CPU, les E/S et la mémoire peuvent tous contribuer au temps de réponse.
```bash
vmstat 1 5
free -h
df -h
sudo docker stats --no-stream
curl -sS -o /dev/null -w 'dns=%{time_namelookup} connect=%{time_connect} ttfb=%{time_starttransfer} total=%{time_total}\n' https://example.com
```
Les temps curl sont cumulatifs depuis le début de la requête. Tester plusieurs fois depuis des clients représentatifs ; ne pas générer de charge importante sur un service tiers.
## Coût total
Additionner abonnement VPS, stockage de sauvegarde, domaines, trafic facturé, supervision et temps d'exploitation. Exemple fictif : 20 USD de VPS + 5 USD de sauvegarde + 2 USD de domaine amorti = 27 USD mensuels hors taxes et travail. Comparer ce coût à la capacité réellement utilisée.
## Exercice corrigé
Pourquoi ajouter de la RAM ne résout-il pas toujours une lenteur SQL ? La requête peut manquer d'index ou attendre un verrou. Pourquoi mesurer les pics de build ? Ils peuvent dépasser largement la consommation au repos.

## Référence

https://man7.org/linux/man-pages/man8/vmstat.8.html

Rédaction assistée par IA. Les exercices non explicitement validés restent à réaliser.
