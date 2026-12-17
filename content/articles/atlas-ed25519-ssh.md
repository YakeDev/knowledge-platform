---
title: "ATLAS — Cryptographie et clés SSH Ed25519"
description: "Comprendre cryptographie et clés ssh ed25519 et pratiquer le diagnostic sur une infrastructure Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, reseaux, securite, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://man.openbsd.org/ssh-keygen
---

## Deux identités distinctes
La clé d'hôte authentifie le serveur ; la clé utilisateur permet au client de prouver la possession de sa clé privée par signature. Ed25519 est un algorithme de signature, non un algorithme de chiffrement des fichiers. SSH négocie séparément les clés de session et le chiffrement du canal.

## Créer une identité
Sur le client, choisir un nom inédit pour ne pas écraser une clé existante :
```bash
ssh-keygen -t ed25519 -f ~/.ssh/atlas_ed25519 -C "atlas-client"
ssh-keygen -lf ~/.ssh/atlas_ed25519.pub
```
Choisir une phrase secrète robuste. Le fichier .pub peut être transmis au serveur ; le fichier sans extension reste privé. Sur un client disposant de ssh-copy-id, installer la clé via ssh-copy-id -i ~/.ssh/atlas_ed25519.pub ubuntu@203.0.113.10 après vérification de l'identité du serveur. Sous Windows, cette commande peut être absente ; utiliser alors un transfert authentifié de la clé publique et l'ajouter au fichier authorized_keys du compte distant.

## Vérifier
```bash
ssh -o IdentitiesOnly=yes -i ~/.ssh/atlas_ed25519 ubuntu@203.0.113.10
```
Sur le serveur, contrôler les permissions de ~/.ssh (700) et authorized_keys (600), ainsi que leur propriétaire. Vérifier les journaux pour Accepted publickey. known_hosts, sur le client, mémorise les identités des serveurs ; authorized_keys, sur le serveur, autorise les clés utilisateur.

## Exercice corrigé
Pourquoi préférer une clé par appareil ? Pour révoquer un appareil perdu sans remplacer toutes les identités. ssh-keyscan authentifie-t-il à lui seul un serveur ? Non, son résultat doit être comparé à une empreinte obtenue par un canal de confiance.

## Référence

https://man.openbsd.org/ssh-keygen

Rédaction assistée par IA. Les exercices non explicitement validés restent des résultats attendus.
