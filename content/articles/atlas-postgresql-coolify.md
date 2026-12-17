---
title: "ATLAS — PostgreSQL : données, accès et sauvegardes"
description: "Configurer un accès privé à PostgreSQL et vérifier une sauvegarde par une restauration de test."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [coolify, docker, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://www.postgresql.org/docs/current/backup.html
---

## Objectif

Relier une application à une base PostgreSQL privée, puis vérifier une sauvegarde en la restaurant dans une base de test distincte.

## Architecture
PostgreSQL conserve son état dans un répertoire persistant. Créer un rôle applicatif limité et une base dédiée. Le port 5432 doit normalement rester sur le réseau privé des services.
## Laboratoire
Dans une instance de test, avec les identifiants fournis par un canal sûr :
```bash
psql -h localhost -U atlas_app -d atlas_demo
```
Dans psql :
```sql
CREATE TABLE notes (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, message text NOT NULL);
INSERT INTO notes (message) VALUES ('ATLAS');
SELECT * FROM notes;
```
Utiliser une base de laboratoire vide. Dans Coolify, configurer la connexion interne de l'application avec les paramètres réellement fournis ; localhost désigne le conteneur lui-même, pas la base distante.
## Sauvegarde logique
```bash
pg_dump -h localhost -U atlas_app -Fc atlas_demo > atlas-demo.dump
pg_restore --list atlas-demo.dump
```
Adapter l'hôte et le rôle aux droits requis. Restaurer dans une base de test distincte pour vérifier réellement la sauvegarde. Protéger et externaliser les fichiers ; prévoir aussi les rôles et autres objets globaux selon le besoin.
## Exercice corrigé
Un volume persistant protège-t-il contre une suppression SQL ? Non. Pourquoi éviter le superutilisateur pour l'application ? Pour limiter les conséquences d'une faille.

## Référence

https://www.postgresql.org/docs/current/backup.html

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
