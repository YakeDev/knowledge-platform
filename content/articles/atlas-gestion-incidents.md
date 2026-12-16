---
title: "ATLAS — Diagnostic et gestion des incidents"
description: "Comprendre diagnostic et gestion des incidents et préparer une exploitation fiable."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [devops, linux, infrastructure, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://sre.google/sre-book/managing-incidents/
---

## Méthode
Détecter, qualifier l'impact, stabiliser, diagnostiquer, rétablir puis analyser. Noter les heures, symptômes, hypothèses, commandes et résultats. Éviter les changements simultanés qui rendent la causalité impossible à établir.
## Runbook HTTP indisponible
```bash
dig example.com A
curl -I --max-time 10 https://example.com
sudo docker ps -a
sudo ss -ltnp
df -h
free -h
```
Adapter le domaine. Examiner ensuite les logs du proxy et de l'application identifiés. Distinguer DNS, réseau, TLS, proxy, application et base. Ne pas redémarrer tous les services sans hypothèse.
## Retour d'expérience ATLAS
La panne SSH de Coolify comportait plusieurs causes successives : bannissement, politique d'authentification et confiance de la clé d'hôte. Une connexion manuelle authentifiée a validé le chemin avant le test de l'interface. La persistance des corrections reste un contrôle ouvert.
## Exercice corrigé
Pourquoi un ping réussi ne clôt-il pas un incident HTTP ? Il ne valide ni TLS ni l'application. Qu'est-ce qu'un post-mortem sans blâme ? Une analyse des facteurs techniques et organisationnels orientée prévention.

## Référence

https://sre.google/sre-book/managing-incidents/

Rédaction assistée par IA. Les exercices non explicitement validés restent à réaliser.
