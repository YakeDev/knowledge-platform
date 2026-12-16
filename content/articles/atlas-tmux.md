---
title: "ATLAS — Tmux et sessions SSH persistantes"
description: "Comprendre et pratiquer tmux et sessions ssh persistantes dans un laboratoire Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://github.com/tmux/tmux/wiki
---

## Pourquoi tmux ?
Une session SSH peut se couper pendant une installation. tmux maintient un serveur de sessions sur la machine distante, indépendamment du terminal client. Il ne survit pas automatiquement au redémarrage du VPS.
```bash
sudo apt install tmux
tmux new -s atlas
```
Ces commandes s'exécutent sur le VPS. Dans la session, lancer par exemple watch -n 2 uptime. Ctrl+C arrête watch. Ctrl+B puis D détache la session sans arrêter son programme.

## Reprendre depuis un autre appareil
Se connecter en SSH au même serveur avec le même compte, puis :
```bash
tmux ls
tmux attach -t atlas
```
La commande est attach, non attached. Le serveur tmux appartient à l'utilisateur : changer de compte peut empêcher de retrouver la session. Ctrl+B puis C crée une fenêtre ; Ctrl+B puis N passe à la suivante.

## Limites
tmux n'est ni un gestionnaire de services ni une sauvegarde. Pour les services permanents, préférer systemd ou une politique de redémarrage adaptée. Ne pas tuer une session contenant une installation en cours.

## Exercice corrigé
Démarrer watch, détacher, fermer SSH puis reconnecter et rattacher. Le résultat attendu est la reprise de l'affichage. Ce mécanisme a été observé dans ATLAS. Pourquoi une commande tapée pendant watch ne lance-t-elle pas Bash ? watch occupe le premier plan ; il faut d'abord l'interrompre.

## Référence

https://github.com/tmux/tmux/wiki

Rédaction assistée par IA. Sauf mention explicite, les exercices sont proposés et non attestés.
