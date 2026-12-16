---
title: "ATLAS — Utilisateurs, groupes et permissions Linux"
description: "Comprendre et pratiquer utilisateurs, groupes et permissions linux dans un laboratoire Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://man7.org/linux/man-pages/man1/chmod.1.html
---

## Comprendre les identités
Linux associe chaque processus à un UID et des GID. Root possède normalement l'UID 0. sudo exécute une commande avec les privilèges autorisés par la politique sudoers ; ce n'est pas une raison de travailler constamment en root.
```bash
id
whoami
getent group sudo
sudo -l
```
id affiche les identités et groupes ; getent interroge les sources de comptes configurées ; sudo -l liste les autorisations.

## Permissions
Les droits r, w, x valent respectivement 4, 2, 1. Les trois triplets concernent propriétaire, groupe et autres. Pour un dossier, x permet la traversée, r la lecture des noms et w la modification des entrées sous réserve des autres droits.
```bash
mkdir -p ~/atlas-permissions
cd ~/atlas-permissions
touch exemple.txt
chmod 640 exemple.txt
ls -l exemple.txt
stat exemple.txt
```
640 signifie lecture-écriture pour le propriétaire, lecture pour le groupe et aucun droit pour les autres. Une clé privée SSH doit rester accessible uniquement à son propriétaire, typiquement mode 600.

## Administration
Sur une VM de laboratoire uniquement, sudo adduser stagiaire crée un compte. sudo usermod -aG sudo stagiaire accorde potentiellement des privilèges administratifs complets : ne le faire que si nécessaire. Sans -a, -G remplace les groupes supplémentaires. Une nouvelle session est nécessaire pour actualiser les groupes. Utiliser sudo visudo pour éditer sudoers avec contrôle syntaxique.

## Exercice corrigé
Quel mode correspond à rw------- ? 600. Pourquoi chmod 777 n'est-il pas une solution générale ? Il accorde des droits excessifs et masque la cause réelle du problème.

## Référence

https://man7.org/linux/man-pages/man1/chmod.1.html

Rédaction assistée par IA. Sauf mention explicite, les exercices sont proposés et non attestés.
