---
title: "ATLAS — Processus, systemd et journaux Linux"
description: "Comprendre et pratiquer processus, systemd et journaux linux dans un laboratoire Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://www.freedesktop.org/software/systemd/man/latest/systemctl.html
---

## Processus et services
Un processus est une instance d'un programme, identifiée par un PID. systemd supervise des unités, notamment les services et sockets.
```bash
ps aux
top
systemctl --failed
systemctl status ssh --no-pager
systemctl is-enabled ssh
sudo journalctl -u ssh -n 50 --no-pager
```
ps fournit un instantané ; top actualise les mesures (q pour quitter). status indique l'état actuel, is-enabled renseigne sur l'activation au démarrage, pas nécessairement sur l'exécution. journalctl filtre les événements par unité.

## Diagnostiquer avant de redémarrer
```bash
sudo journalctl -u ssh --since "30 minutes ago"
sudo ss -ltnp
sudo sshd -t
```
Comparer les erreurs, les sockets et la configuration. Un service actif ne prouve pas que son port est accessible depuis Internet. Sur Ubuntu, vérifier aussi ssh.socket si l'activation par socket est utilisée.

## Actions administratives
start démarre une unité, stop l'arrête, restart l'arrête puis la relance ; reload demande une relecture si elle est supportée. daemon-reload recharge les définitions d'unités, pas automatiquement la configuration interne des applications. Ne pas arrêter SSH depuis son unique accès distant.

## Exercice corrigé
Pourquoi consulter les journaux avant un redémarrage ? Pour conserver les indices et éviter de masquer la cause. Un service enabled est-il forcément actif ? Non.

## Référence

https://www.freedesktop.org/software/systemd/man/latest/systemctl.html

Rédaction assistée par IA. Sauf mention explicite, les exercices sont proposés et non attestés.
