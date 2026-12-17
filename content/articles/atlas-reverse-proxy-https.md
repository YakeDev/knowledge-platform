---
title: "ATLAS — Reverse proxy, Traefik et HTTPS"
description: "Suivre le trajet d’une requête HTTPS et localiser la cause d’une erreur de routage."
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

Suivre une requête HTTPS du navigateur jusqu’au service interne pour distinguer un problème de DNS, de certificat, de proxy ou d’application.

## Chemin d'une requête
Navigateur → DNS → IP publique → proxy HTTPS → service interne. Le proxy termine généralement TLS et route selon le nom de domaine. Coolify peut utiliser Traefik selon sa configuration.
## Diagnostic
```bash
dig example.com A
curl -I https://example.com
sudo ss -ltnp
sudo docker ps
```
Remplacer le domaine par celui du service. Vérifier DNS, ports 80/443, règles de filtrage, réseau Docker et port interne. Une réponse 502 indique souvent que le proxy ne joint pas son amont ; une 404 peut venir du routeur ou de l'application.
## Sécurité
Ne publier que les ports nécessaires. Les ports Docker peuvent contourner les attentes UFW ; vérifier les chaînes de transit. Dans ATLAS, une règle DOCKER-USER restrictive doit être examinée avant ouverture publique, sans supprimer globalement le filtrage. Vérifier l'émission et le renouvellement ACME et conserver la validation TLS côté client.
## Exercice corrigé
Deux applications peuvent-elles partager le port public 443 ? Oui, le proxy sélectionne la destination selon le domaine. Faut-il publier leurs ports internes sur Internet ? Généralement non.

## Référence

https://coolify.io/docs/

Rédaction assistée par IA. Les procédures proposées restent à tester sauf résultat explicitement attesté.
