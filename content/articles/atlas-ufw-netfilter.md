---
title: "ATLAS — UFW, iptables et nftables"
description: "Comprendre ufw, iptables et nftables et pratiquer le diagnostic sur une infrastructure Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, reseaux, securite, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://documentation.ubuntu.com/server/how-to/security/firewalls/
---

## Architecture du filtrage
Netfilter est le mécanisme de traitement des paquets du noyau Linux. nftables et iptables permettent de configurer des règles ; UFW fournit une interface simplifiée. iptables peut utiliser un backend nftables. INPUT concerne le trafic destiné à l'hôte, FORWARD celui qui transite et OUTPUT celui émis localement.

## Inventaire sans modification
```bash
sudo ufw status verbose
sudo ufw status numbered
sudo nft list ruleset
sudo iptables -S
sudo iptables -t nat -S
```
Comparer les règles réellement actives, pas seulement l'affichage UFW. Docker et Fail2ban peuvent ajouter leurs propres règles.

## Laboratoire de configuration
Sur une VM de test avec console de secours, vérifier le port SSH réel et conserver une session ouverte. Si SSH utilise 22 :
```bash
sudo ufw allow 22/tcp
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw enable
sudo ufw status verbose
```
Tester une seconde connexion avant de fermer la première. Ne pas appliquer aveuglément cette procédure à une infrastructure existante. Les ports publiés par Docker peuvent emprunter des chaînes différentes d'INPUT ; avec le backend iptables, examiner notamment DOCKER-USER. Ne pas vider les règles pour dépanner.

## Exercice corrigé
UFW autorise SSH mais Fail2ban rejette une source : la connexion est-elle garantie ? Non. Le verdict dépend du chemin et de l'ensemble des règles effectives.

## Référence

https://documentation.ubuntu.com/server/how-to/security/firewalls/

Rédaction assistée par IA. Les exercices non explicitement validés restent des résultats attendus.
