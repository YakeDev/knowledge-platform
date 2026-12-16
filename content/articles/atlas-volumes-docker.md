---
title: "ATLAS — Volumes Docker et persistance des données"
description: "Comprendre et pratiquer volumes docker et persistance des données dans un laboratoire Docker."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/engine/storage/volumes/
---

## Trois types de stockage
La couche d'écriture appartient au conteneur et disparaît à sa suppression. Un volume nommé est géré par Docker ; un bind mount associe un chemin de l'hôte ; tmpfs conserve des données temporaires en mémoire.

## Laboratoire de persistance
Utiliser un nom de volume inédit :
```bash
sudo docker volume create atlas-demo-data
sudo docker run --rm --mount type=volume,src=atlas-demo-data,dst=/data alpine sh -c 'echo ATLAS > /data/message.txt'
sudo docker run --rm --mount type=volume,src=atlas-demo-data,dst=/data,readonly alpine cat /data/message.txt
sudo docker volume inspect atlas-demo-data
```
Le second conteneur doit lire ATLAS malgré la disparition du premier. Le mode readonly empêche les écritures via ce montage. Après vérification, sudo docker volume rm atlas-demo-data supprime les données de ce laboratoire : ne jamais appliquer à un volume de production.

## Bind mounts et sauvegardes
Un bind mount est utile pour servir un fichier de configuration ou du HTML depuis l'hôte. Les permissions de l'hôte restent pertinentes. Un volume n'est pas une sauvegarde : prévoir des copies indépendantes et une restauration testée. Pour PostgreSQL, préférer une méthode cohérente avec le moteur, par exemple pg_dump pour une sauvegarde logique, plutôt qu'une copie à chaud arbitraire.

## Exercice corrigé
docker rm supprime-t-il systématiquement les volumes nommés ? Non. Pourquoi éviter docker volume prune sans inventaire ? Des volumes inutilisés à cet instant peuvent contenir des données importantes.

## Référence

https://docs.docker.com/engine/storage/volumes/

Rédaction assistée par IA. Les exercices proposés ne sont pas des tests attestés.
