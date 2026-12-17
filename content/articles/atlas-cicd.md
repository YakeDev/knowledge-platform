---
title: "ATLAS — Pipelines CI/CD et déploiements reproductibles"
description: "Tracer une version depuis Git jusqu’au déploiement et préparer un retour arrière vérifiable."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [coolify, docker, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.github.com/en/actions
---

## Objectif

Suivre une version du commit à la préproduction, puis identifier les contrôles avant la mise en ligne et les conditions d’un retour arrière.

## Cycle de livraison
Commit → tests → build → artefact → préproduction → validation → production → observation. CI intègre et vérifie les changements ; la livraison continue maintient une version déployable ; le déploiement continu automatise sa mise en production.
## Exemple GitHub Actions
Pour un projet npm avec scripts test et build :
```yaml
name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
```
Adapter Node et les scripts au projet ; en production, épingler les actions à des SHA vérifiés. Ce workflow ne déploie rien. Configurer les protections de branche et déclencher Coolify après les contrôles requis, selon les capacités de la version. Un webhook sur chaque push ne garantit pas que CI a réussi.
## Retour arrière
Identifier le SHA et l'image précédents, vérifier la compatibilité des migrations, redéployer puis contrôler la santé. Ne pas confondre rollback applicatif et restauration des données.
## Exercice corrigé
Pourquoi séparer CI et déploiement ? Pour éviter de publier une version non vérifiée. Pourquoi conserver le SHA ? Pour tracer précisément la version livrée.

## Référence

https://docs.github.com/en/actions

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
