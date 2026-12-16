---
title: "ATLAS — APT, paquets et noyau Linux"
description: "Comprendre et pratiquer apt, paquets et noyau linux dans un laboratoire Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://documentation.ubuntu.com/server/
---

## Les couches
dpkg gère les paquets Debian locaux ; APT résout les dépendances et exploite les dépôts. Le noyau gère notamment mémoire, processus et périphériques ; la distribution fournit les outils autour de lui.
```bash
cat /etc/os-release
uname -r
sudo apt update
apt list --upgradable
apt-cache policy openssh-server
dpkg -l openssh-server
apt-mark showhold
```
apt update actualise les index. policy montre les versions disponibles et leur provenance. showhold identifie les paquets retenus. Une version Candidate: (none) peut signaler un dépôt absent, incompatible ou un index non actualisé, comme lors du laboratoire Docker ATLAS.

## Maintenance
```bash
sudo apt upgrade
test -f /var/run/reboot-required && cat /var/run/reboot-required
```
Lire les changements avant confirmation. full-upgrade peut retirer des paquets : examiner sa simulation avant usage. Les dépôts doivent être signés ; ne pas désactiver les contrôles APT. Un nouveau noyau installé n'est pas nécessairement celui actuellement exécuté.

## Vérification après redémarrage
Prévoir sauvegarde, console de secours et fenêtre de maintenance. Après redémarrage, vérifier uname -r, uptime et systemctl --failed. Ne pas supprimer manuellement les anciens noyaux sans stratégie de récupération.

## Exercice corrigé
Pourquoi uname -r ne change-t-il pas immédiatement après installation d'un noyau ? Le noyau actif reste chargé jusqu'au redémarrage normal. Quelle commande actualise les index sans installer les mises à jour ? apt update.

## Référence

https://documentation.ubuntu.com/server/

Rédaction assistée par IA. Sauf mention explicite, les exercices sont proposés et non attestés.
