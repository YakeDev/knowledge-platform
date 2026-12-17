---
title: "ATLAS — DNS, HTTP et TLS"
description: "Comprendre dns, http et tls et pratiquer le diagnostic sur une infrastructure Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, reseaux, securite, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://www.rfc-editor.org/rfc/rfc9110
---

## Trois couches complémentaires
DNS résout les noms en informations telles que les adresses A (IPv4) et AAAA (IPv6). CNAME désigne un autre nom. Le TTL influence la durée de mise en cache. HTTP transporte les requêtes et réponses ; HTTPS ajoute TLS pour protéger le canal et authentifier le serveur.

## Observer un domaine
Sur un client avec dig, curl et OpenSSL :
```bash
dig example.com A
dig example.com AAAA
curl -I https://example.com
openssl s_client -connect example.com:443 -servername example.com </dev/null
```
dig affiche les réponses DNS ; curl -I demande les en-têtes ; s_client expose les détails de négociation et du certificat. SNI permet de sélectionner le certificat selon le nom demandé. Ne pas considérer s_client seul comme une validation complète du nom et de la chaîne : utiliser aussi un client HTTPS qui vérifie les certificats.

## Préparer un déploiement
Créer les enregistrements correspondant aux adresses réellement disponibles. Vérifier la résolution publique, puis le reverse proxy, les ports et le certificat. ACME automatise l'émission et le renouvellement des certificats ; HTTP-01 exige normalement un accès public au port 80, tandis que DNS-01 utilise un enregistrement TXT. Ne pas publier de jeton DNS.

## Diagnostic
NXDOMAIN signifie que le nom demandé n'existe pas selon la réponse DNS. Une erreur TLS peut provenir d'un certificat expiré, d'un nom incorrect ou d'une chaîne non approuvée. HTTP 502 suggère généralement un problème entre proxy et service amont. Ne pas contourner durablement les contrôles TLS avec curl -k.

## Exercice corrigé
Un DNS correct garantit-il une application disponible ? Non, il faut aussi vérifier réseau, TLS, proxy et application. Pourquoi ne pas créer un AAAA sans IPv6 fonctionnelle ? Certains clients tenteraient une connexion inutilisable.

## Référence

https://www.rfc-editor.org/rfc/rfc9110

Rédaction assistée par IA. Les exercices non explicitement validés restent des résultats attendus.
