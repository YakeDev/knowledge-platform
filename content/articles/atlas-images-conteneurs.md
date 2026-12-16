---
title: "ATLAS — Images et cycle de vie des conteneurs"
description: "Comprendre et pratiquer images et cycle de vie des conteneurs dans un laboratoire Docker."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/reference/cli/docker/container/
---

## Du registre à l'exécution
Un registre distribue les images. Un tag est une référence mutable ; un digest identifie un contenu précis. Le processus principal détermine normalement la durée de vie du conteneur.
```bash
sudo docker pull alpine:3.22
sudo docker image ls
sudo docker run --name atlas-cycle alpine:3.22 echo Bonjour
sudo docker ps -a
sudo docker logs atlas-cycle
sudo docker inspect atlas-cycle --format '{{.State.ExitCode}}'
sudo docker rm atlas-cycle
```
Choisir un nom libre. Le code 0 indique une fin normale. docker ps sans -a n'affiche que les conteneurs actifs. Supprimer un conteneur ne supprime pas automatiquement son image.

## Service persistant
```bash
sudo docker run -d --name atlas-cycle-web -p 127.0.0.1:8091:80 nginx:alpine
curl -I http://127.0.0.1:8091
sudo docker logs --tail 20 atlas-cycle-web
sudo docker stop atlas-cycle-web
sudo docker rm atlas-cycle-web
```
Vérifier que le nom et le port sont libres. -d détache le client ; -p publie le port. Le nettoyage vise uniquement le conteneur créé pour ce laboratoire. Une politique restart peut relancer un service, mais ne corrige pas un défaut applicatif.

## Exercice corrigé
Pourquoi un conteneur Exited (0) n'est-il pas forcément en panne ? Son programme peut avoir terminé normalement. Pourquoi préférer un digest en production ? Pour rendre la version déployée reproductible.

## Référence

https://docs.docker.com/reference/cli/docker/container/

Rédaction assistée par IA. Les exercices proposés ne sont pas des tests attestés.
