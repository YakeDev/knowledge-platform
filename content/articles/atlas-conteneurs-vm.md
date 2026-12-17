---
title: "ATLAS — Conteneurs et machines virtuelles"
description: "Comprendre et pratiquer conteneurs et machines virtuelles dans un laboratoire Docker."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
---

## Deux modèles d'isolation
Une VM exécute un noyau invité sur du matériel virtualisé. Un conteneur Linux partage normalement le noyau hôte. Les namespaces isolent notamment les processus, montages et réseaux ; les cgroups comptabilisent et limitent des ressources. Cette isolation ne constitue pas une frontière inviolable.
Docker utilise un démon, un runtime et des images constituées de couches. Une image est un modèle ; un conteneur est une instance dotée d'une couche d'écriture.

## Laboratoire
Sur le VPS équipé de Docker :
```bash
uname -r
sudo docker run --rm alpine uname -r
sudo docker run --rm alpine cat /etc/os-release
sudo docker run --rm --memory=128m --cpus=0.5 alpine echo ATLAS
```
Comparer les noyaux et les distributions : Alpine possède son propre espace utilisateur, mais utilise normalement le noyau Linux hôte. --rm supprime le conteneur à sa sortie ; les limites de ressources ne réservent pas nécessairement ces ressources.

## Choisir
Une VM est utile pour isoler des systèmes complets ou des noyaux différents. Les conteneurs facilitent la reproductibilité et la densité des applications. Pour du code non fiable, évaluer une isolation renforcée plutôt que supposer Docker suffisant.

## Exercice corrigé
Deux conteneurs peuvent-ils utiliser des distributions différentes ? Oui, si leurs espaces utilisateurs sont compatibles avec le noyau hôte. Une image est-elle une VM ? Non.

## Référence

https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/

Rédaction assistée par IA. Les exercices proposés ne sont pas des tests attestés.
