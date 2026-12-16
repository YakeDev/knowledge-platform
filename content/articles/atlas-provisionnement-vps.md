---
title: "ATLAS — Provisionner un VPS Ubuntu"
description: "Choisir les ressources, établir un accès initial et préparer le serveur."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, vps, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://documentation.ubuntu.com/server/
---

## Choisir son infrastructure
Un VPS non administré implique la responsabilité des mises à jour, des accès et des sauvegardes. Dimensionner la RAM selon les applications et leurs bases, le disque selon les données et les images Docker. La proximité géographique réduit généralement la latence, mais le routage réel doit être mesuré.

## Première connexion
Depuis le terminal local, remplacer l'adresse de documentation par celle du serveur :
```bash
ssh ubuntu@203.0.113.10
```
Le compte initial dépend du fournisseur. Comparer l'empreinte du serveur avec celle obtenue par la console de confiance avant d'accepter la clé. Ne jamais transmettre le mot de passe initial dans un article.

## Inventaire et mises à jour
Sur le VPS :
```bash
whoami
hostnamectl
cat /etc/os-release
free -h
df -h
sudo apt update
apt list --upgradable
sudo apt upgrade
```
apt update actualise les index ; upgrade installe les mises à jour disponibles. Examiner les changements avant confirmation. Prévoir une fenêtre de maintenance si des services existent.
```bash
test -f /var/run/reboot-required && cat /var/run/reboot-required
uname -r
```
Si un redémarrage est nécessaire, vérifier la console de secours et les sauvegardes avant sudo reboot. Reconnecter puis vérifier uname -r et systemctl --failed.

## Critères de réception
Accès de secours disponible, identité du serveur vérifiée, inventaire établi, mises à jour effectuées, accès SSH testé. Le serveur n'est pas encore prêt pour la production : durcissement et sauvegardes restent nécessaires.

## Exercice corrigé
Pourquoi apt update ne suffit-il pas ? Il actualise les métadonnées sans installer les correctifs. Pourquoi conserver une console de secours ? Elle permet de récupérer un accès lorsque SSH devient indisponible.

## Référence

https://documentation.ubuntu.com/server/

Rédaction assistée par IA. Les exercices proposés ne constituent pas des tests attestés.
