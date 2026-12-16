---
title: "ATLAS — Construire une image avec Dockerfile"
description: "Comprendre et pratiquer construire une image avec dockerfile dans un laboratoire Docker."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/build/concepts/dockerfile/
---

## Le contexte de construction
Un Dockerfile décrit les étapes de construction. FROM sélectionne une base, COPY ajoute des fichiers, RUN exécute une instruction pendant le build, CMD fournit la commande ou les arguments par défaut au démarrage. EXPOSE documente un port mais ne le publie pas.

## Laboratoire
Créer un dossier inédit atlas-image et y placer index.html contenant `<h1>ATLAS</h1>`, puis ce Dockerfile :
```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
EXPOSE 80
```
Depuis ce dossier :
```bash
sudo docker build -t atlas-web:1 .
sudo docker run --rm -d --name atlas-build-test -p 127.0.0.1:8092:80 atlas-web:1
curl http://127.0.0.1:8092
sudo docker stop atlas-build-test
```
Vérifier les noms et ports avant exécution. Le point représente le contexte. Une modification du HTML nécessite ici une reconstruction, contrairement à un bind mount.

## Bonnes pratiques
Utiliser .dockerignore pour exclure .git, fichiers .env et dépendances locales inutiles. Ne jamais intégrer des secrets via COPY, ARG ou ENV de construction ; utiliser les montages de secrets BuildKit. Les builds multi-stage séparent compilation et exécution. Fixer et actualiser les versions de base, utiliser un utilisateur non privilégié lorsque l'application le permet.

## Exercice corrigé
RUN et CMD s'exécutent-ils au même moment ? Non, construction et démarrage respectivement. EXPOSE ouvre-t-il le pare-feu ? Non.

## Référence

https://docs.docker.com/build/concepts/dockerfile/

Rédaction assistée par IA. Les exercices proposés ne sont pas des tests attestés.
