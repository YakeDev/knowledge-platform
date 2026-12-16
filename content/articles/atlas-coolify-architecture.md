---
title: "ATLAS — Architecture et fonctionnement de Coolify"
description: "Comprendre architecture et fonctionnement de coolify et préparer un déploiement maîtrisé."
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

Coolify est une plateforme de déploiement auto-hébergée qui pilote Docker sur des serveurs accessibles par SSH. Le plan de contrôle gère les projets, sources et déploiements ; les conteneurs exécutent les applications ; le proxy distribue les requêtes HTTP selon le domaine. Une panne du plan de contrôle n'implique pas nécessairement l'arrêt immédiat des applications.
## Inventaire
```bash
sudo docker ps
sudo docker network ls
sudo docker stats --no-stream
```
Identifier les composants sans supposer leurs noms ou versions. Le VPS reste sous la responsabilité de son administrateur : mises à jour, sécurité, capacité et sauvegardes.
## Exercice corrigé
Coolify est-il un hyperviseur ? Non. Peut-on héberger plusieurs projets sur un serveur ? Oui, sous réserve des ressources et de l'isolation. Un projet Coolify ne constitue pas une frontière de sécurité équivalente à une VM.

## Référence

https://coolify.io/docs/

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
