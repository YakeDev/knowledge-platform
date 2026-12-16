---
title: "ATLAS — Monitoring, observabilité et alertes"
description: "Comprendre monitoring, observabilité et alertes et préparer une exploitation fiable."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [devops, linux, infrastructure, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://prometheus.io/docs/introduction/overview/
---

## Observer un système
Les métriques quantifient un phénomène, les logs décrivent des événements et les traces suivent une requête entre composants. Le monitoring vérifie des conditions connues ; l'observabilité aide à expliquer des comportements inattendus.
```bash
uptime
free -h
df -h
sudo docker stats --no-stream
sudo journalctl -p err -b --no-pager
```
Ces commandes fournissent des instantanés, pas un historique. Prometheus collecte des métriques ; Grafana permet de les visualiser. Un exportateur doit rester accessible uniquement aux collecteurs autorisés.
## Construire des alertes
Surveiller disponibilité HTTP, latence, taux d'erreurs, saturation mémoire et espace disque. Définir un seuil, une durée et une action. Exemple pédagogique : alerter si le disque dépasse 85 % pendant 15 minutes, puis identifier les répertoires en croissance sans supprimer aveuglément des données.
## Exercice corrigé
Pourquoi une moyenne CPU faible ne prouve-t-elle pas la bonne santé ? Elle peut masquer des pics ou des blocages d'E/S. Pourquoi tester les alertes ? Pour vérifier leur acheminement et leur utilité opérationnelle.

## Référence

https://prometheus.io/docs/introduction/overview/

Rédaction assistée par IA. Les exercices non explicitement validés restent à réaliser.
