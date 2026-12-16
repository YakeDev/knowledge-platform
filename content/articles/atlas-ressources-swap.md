---
title: "ATLAS — CPU, RAM, stockage et SWAP"
description: "Comprendre et pratiquer cpu, ram, stockage et swap dans un laboratoire Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://man7.org/linux/man-pages/man8/swapon.8.html
---

## Mesurer les ressources
```bash
uptime
free -h
vmstat 1 5
df -h
df -i
lsblk
swapon --show
```
La charge moyenne inclut notamment les tâches exécutables et certaines attentes d'E/S. La colonne available de free estime la mémoire mobilisable. vmstat observe les échanges mémoire et l'activité CPU ; df -i détecte l'épuisement des inodes même si des octets restent libres.

## Comprendre le swap
Le swap permet de déplacer certaines pages mémoire vers un stockage plus lent. Il peut amortir une pression mémoire, mais ne remplace pas la RAM. Dans ATLAS, un fichier de 4 Gio a été activé ; sa persistance après redémarrage doit être vérifiée.

## Laboratoire sur une VM ext4
Vérifier préalablement l'espace libre, l'absence du fichier cible et les swaps existants. Ne pas répéter sur le serveur ATLAS déjà configuré.
```bash
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
swapon --show
```
fallocate réserve l'espace ; mkswap initialise la signature ; swapon active le fichier. Pour la persistance, sauvegarder /etc/fstab puis ajouter une seule entrée /swapfile none swap sw 0 0 après vérification. Exécuter sudo systemctl daemon-reload et contrôler la configuration. Tester après un redémarrage planifié. Les systèmes de fichiers comme Btrfs exigent des précautions différentes.

## Exercice corrigé
Un disque plein peut-il empêcher une application de fonctionner malgré une RAM disponible ? Oui. Pourquoi éviter swapoff sous forte pression mémoire ? Les pages doivent revenir en RAM et peuvent provoquer un manque de mémoire.

## Référence

https://man7.org/linux/man-pages/man8/swapon.8.html

Rédaction assistée par IA. Sauf mention explicite, les exercices sont proposés et non attestés.
