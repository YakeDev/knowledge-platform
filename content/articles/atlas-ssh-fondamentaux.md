---
title: "ATLAS — Comprendre et utiliser SSH"
description: "Administrer un serveur distant et diagnostiquer une connexion."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, vps, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://man.openbsd.org/ssh
---

## Architecture
SSH établit un canal chiffré entre un client et un serveur. La clé d'hôte authentifie le serveur ; la clé utilisateur ou un autre mécanisme authentifie le client. Le port TCP habituel est 22.

## Connexion et alias
Sur le client local :
```bash
ssh ubuntu@203.0.113.10
```
Dans le fichier ~/.ssh/config du client, adapter les valeurs :
```text
Host atlas
    HostName 203.0.113.10
    User ubuntu
    Port 22
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes
```
Puis ssh atlas. L'alias est local : il faut configurer séparément chaque appareil et préférer une clé distincte par appareil.

## Observer le serveur
```bash
sudo systemctl status ssh --no-pager
sudo ss -ltnp
sudo journalctl -u ssh -n 30 --no-pager
```
systemctl vérifie le service ; ss montre les sockets ; journalctl consulte les événements. Sur Ubuntu, le service peut être associé à une activation par socket.

## Diagnostic par couches
Depuis le client, ssh -v atlas affiche les étapes de connexion. Un timeout suggère un problème de chemin ou de filtrage ; Connection refused peut provenir d'un service absent ou d'un rejet actif ; Permission denied indique un échec d'authentification. Host key verification failed impose de vérifier l'identité du serveur, pas de désactiver la protection.

## Modifier SSH sans perdre l'accès
Conserver la session actuelle et une console de secours. Sauvegarder les fichiers concernés, examiner les directives Include et Match, puis utiliser sudo sshd -t pour la syntaxe et sudo sshd -T pour les paramètres effectifs. Après une modification validée, recharger le service et tester une seconde session avant de fermer la première.

## Exercice corrigé
Pourquoi ssh atlas ne fonctionne-t-il pas automatiquement sur une tablette ? L'alias et la clé sont propres au client. Pourquoi sshd -t ne garantit-il pas une connexion ? Il vérifie la syntaxe, pas le réseau ni l'authentification réelle.

## Référence

https://man.openbsd.org/ssh

Rédaction assistée par IA. Les exercices proposés ne constituent pas des tests attestés.
