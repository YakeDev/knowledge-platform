---
title: "ATLAS — Docker Compose : orchestrer plusieurs services"
description: "Comprendre et pratiquer docker compose : orchestrer plusieurs services dans un laboratoire Docker."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/compose/
---

## Décrire une application
Compose décrit services, réseaux et volumes dans un fichier YAML. Un projet fournit un périmètre de noms et un réseau par défaut. Les services peuvent se joindre par leur nom DNS interne.

## Laboratoire
Dans un dossier inédit, créer compose.yaml :
```yaml
services:
  web:
    image: nginx:alpine
    ports:
      - "127.0.0.1:8093:80"
  cache:
    image: redis:7-alpine
    volumes:
      - cache-data:/data
volumes:
  cache-data:
```
Ce cache est un exemple indépendant : Nginx ne l'utilise pas automatiquement. Aucun port Redis n'est publié. Vérifier la disponibilité du port local.
```bash
sudo docker compose config
sudo docker compose up -d
sudo docker compose ps
sudo docker compose logs --tail 20
curl -I http://127.0.0.1:8093
sudo docker compose exec cache redis-cli ping
sudo docker compose down
```
Le résultat Redis attendu est PONG. config valide et résout la configuration ; attention aux secrets éventuellement affichés. down retire les conteneurs et réseaux du projet, mais conserve normalement les volumes nommés. down -v peut détruire ces données.

## Production
depends_on ne garantit pas à lui seul que le service est prêt ; prévoir des healthchecks et des tentatives de reconnexion applicatives. Les secrets doivent être gérés hors du dépôt. Fixer les versions et tester les mises à jour.

## Exercice corrigé
Quel nom utiliser pour joindre Redis depuis un service du même projet ? cache, port 6379. Faut-il publier ce port sur Internet ? Non.

## Référence

https://docs.docker.com/compose/

Rédaction assistée par IA. Les exercices proposés ne sont pas des tests attestés.
