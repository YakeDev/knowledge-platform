---
title: "ATLAS — Installer et sécuriser Coolify"
description: "Préparer une installation de Coolify et vérifier l’accès à l’hôte sans exposer le panneau d’administration."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [coolify, docker, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://coolify.io/docs/
---

## Objectif

Vérifier les prérequis de Coolify, confirmer que la plateforme accède à son hôte et garder le panneau d’administration hors de l’accès public.

## Préparation
Vérifier les prérequis de la version officielle, les ressources, les ports, les sauvegardes et l'accès de secours. L'installateur officiel exécute des opérations privilégiées : télécharger et examiner le script avant de l'exécuter sur un serveur dédié.
```bash
curl -fsSL https://cdn.coollabs.io/coolify/install.sh -o coolify-install.sh
less coolify-install.sh
```
Après vérification de la provenance et des instructions officielles, exécuter sudo bash coolify-install.sh. Ne pas relancer sur une installation existante sans diagnostic.
## Incident ATLAS
La connexion du conteneur au SSH de l'hôte échouait. Le diagnostic a distingué réseau, bannissement Fail2ban, politique root et vérification de clé d'hôte. Le test SSH authentifié a finalement retourné root et l'onboarding a validé le serveur. La restriction de root à la source interne doit être réévaluée lors d'un changement de réseau ; la persistance de known_hosts reste à tester.
```bash
sudo fail2ban-client status sshd
sudo sshd -t
sudo docker network inspect coolify
```
Ne pas désactiver globalement le contrôle de clé d'hôte ou le pare-feu. Restreindre l'accès au panneau, activer MFA si disponible et sauvegarder sa configuration.
## Exercice corrigé
Pourquoi une connexion SSH réussie depuis le PC ne valide-t-elle pas Coolify ? La source, l'utilisateur, la clé et le chemin réseau diffèrent.

## Référence

https://coolify.io/docs/

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
