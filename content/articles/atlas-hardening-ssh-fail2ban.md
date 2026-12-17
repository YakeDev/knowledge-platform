---
title: "ATLAS — Durcissement SSH et Fail2ban"
description: "Comprendre durcissement ssh et fail2ban et pratiquer le diagnostic sur une infrastructure Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, reseaux, securite, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://github.com/fail2ban/fail2ban
---

## Défense en profondeur
OpenSSH contrôle l'authentification ; le pare-feu contrôle les flux ; Fail2ban observe les échecs et applique des bannissements temporaires. Aucun de ces mécanismes ne remplace les mises à jour ou les clés protégées.

## Durcir sans verrouillage
Sur Ubuntu, examiner les fichiers inclus dans sshd_config et les blocs Match. Conserver une session active et une console de secours. Après avoir validé une connexion par clé pour un compte sudo, une politique générale peut utiliser PubkeyAuthentication yes, PasswordAuthentication no, KbdInteractiveAuthentication no et PermitRootLogin no. Vérifier les besoins d'automatisation avant modification.
```bash
sudo sshd -t
sudo sshd -T
sudo systemctl reload ssh
```
Tester une seconde connexion avant fermeture de la première. Un bloc Match peut modifier la politique selon la source ou l'utilisateur ; vérifier avec sshd -T -C et des paramètres représentatifs.

## Fail2ban
```bash
sudo apt install fail2ban
sudo fail2ban-client status
sudo fail2ban-client status sshd
sudo journalctl -u fail2ban -n 50 --no-pager
```
Si la jail sshd n'existe pas, vérifier sa configuration et son backend de journaux. Préférer un fichier local à la modification des fichiers distribués. maxretry, findtime et bantime définissent respectivement le seuil, la fenêtre et la durée du bannissement.

## Incident ATLAS
Coolify ne pouvait plus joindre SSH. La capture réseau et les règles nftables ont montré un rejet ; la jail sshd contenait l'adresse du conteneur. Le débannissement ciblé, la correction de la politique SSH et la vérification de la clé d'hôte ont permis un test authentifié réussi. Ne pas reproduire une exception root générale : une exception d'automatisation doit être strictement limitée, documentée et réévaluée si l'adresse du conteneur change. La persistance après recréation reste à vérifier.

## Exercice corrigé
Pourquoi débannir sans corriger l'authentification est-il insuffisant ? Les nouveaux échecs peuvent déclencher un nouveau bannissement. Pourquoi ne pas désactiver Fail2ban globalement ? Cela supprime une couche de protection sans traiter la cause.

## Référence

https://github.com/fail2ban/fail2ban

Rédaction assistée par IA. Les exercices non explicitement validés restent des résultats attendus.
