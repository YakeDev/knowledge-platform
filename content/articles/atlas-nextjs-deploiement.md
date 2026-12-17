---
title: "ATLAS — Déployer une application Next.js"
description: "Construire et vérifier un déploiement Next.js en préproduction, du port interne à l’URL publique."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [coolify, docker, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://nextjs.org/docs/app/getting-started/deploying
---

## Objectif

Construire une application Next.js puis vérifier, en préproduction, que le serveur écoute sur le bon port et que l’application répond par son URL.

## Construire avant de déployer
Dans un projet npm doté d'un lockfile :
```bash
npm ci
npm run build
npm run start
```
Tester localement le port annoncé. Fixer une version Node compatible avec le projet. Next.js peut produire un serveur Node ou un export statique selon ses fonctionnalités ; ne pas confondre ces modes.
## Coolify
Sélectionner le dépôt et la branche, choisir un build pack compatible ou un Dockerfile, renseigner le port interne réel (souvent 3000) et configurer les variables. Le serveur doit écouter sur une interface accessible au proxy. Les variables NEXT_PUBLIC sont généralement intégrées au bundle client pendant le build : elles ne doivent jamais contenir de secrets.
## Vérifier
```bash
curl -I https://example.com
sudo docker ps
```
Remplacer example.com par le domaine configuré. Examiner les journaux du build et du runtime séparément. Prévoir un endpoint de santé, un test fonctionnel et un retour arrière. Les migrations de base doivent être compatibles avec le rollback.
## Exercice corrigé
Pourquoi un build réussi ne suffit-il pas ? Le runtime peut manquer de variables, de mémoire ou de connectivité à la base. Ce déploiement reste un laboratoire à réaliser sur ATLAS.

## Référence

https://nextjs.org/docs/app/getting-started/deploying

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
