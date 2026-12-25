---
title: "Architectures de caisse multisites : du cloud au local-first"
description: "Programme de recherche sur l'autonomie des points de vente, l'impression silencieuse, les applications desktop et la synchronisation."
date: "2026-12-25"
topic: software-engineering
level: Avancé
tags: [POS, local-first, offline-first, architecture, synchronisation, impression]
status: draft
aiAssisted: true
sources:
  - https://www.electronjs.org/docs/latest/api/web-contents
  - https://v2.tauri.app/
  - https://learn.microsoft.com/en-us/microsoft-edge/webview2/
  - https://qz.io/docs/
  - https://www.postgresql.org/docs/
  - https://www.sqlite.org/
  - https://www.inkandswitch.com/local-first/
research:
  kind: research-note
  state: planned
  question: "Comment concevoir un POS multisite économique, autonome et synchronisable sans réécrire inutilement le logiciel métier ?"
  environment: "Laboratoire fictif : deux activités indépendantes, Windows, réseau local et serveur distant."
  method: "Comparaison documentaire, prototypes isolés, essais de panne et mesures reproductibles."
  limitations: "Aucun prototype ni test matériel réalisé ; références à approfondir et coûts à vérifier."
  evidence: []
---

## Problématique
Deux activités commerciales distinctes peuvent partager une direction sans partager leurs stocks, achats, ventes ni caisses. Une base relationnelle commune avec identifiant d'activité facilite la consolidation ; des schémas ou bases distincts renforcent certaines formes d'isolation mais compliquent la maintenance. Aucune de ces options ne garantit le fonctionnement hors Internet.

## Hypothèses architecturales
- Web centralisé et connexion de secours : simplicité, dépendance au serveur.
- Wrapper Windows Electron, Tauri ou WebView2 : réutilisation du web et accès natif, sans autonomie automatique.
- Serveur local Next.js/PostgreSQL par site : opérations sur LAN, synchronisation distante à concevoir.
- Client local-first avec SQLite ou PostgreSQL : persistance locale et moteur de synchronisation.
- Impression Chrome kiosk-printing, QZ Tray ou API native : comparer coûts, sécurité, compatibilité et maintenance avant de créer un agent.

Un Wi-Fi est un accès réseau, pas une garantie Internet. Deux sites indépendants réduisent les conflits intersites si leurs produits et stocks sont distincts ; les conflits intra-site et les référentiels communs subsistent. Étudier Oracle Retail Xstore, ERPNext et Odoo à partir de leurs documentations officielles, sans présumer des installations réelles.

## Programme expérimental
| Mission | Sujet | Livrable |
|---|---|---|
| R&D-001 | Chrome Kiosk | POC impression 58 mm, configuration et limites |
| R&D-002 | Electron/Tauri/WebView2 | Comparatif et prototype sécurisé |
| R&D-003 | PostgreSQL/SQLite | Transactions, migrations, restauration |
| R&D-004 | Offline-first/local-first | Scénarios de panne et périmètre métier |
| R&D-005 | Synchronisation | Outbox/inbox, idempotence, reprise, versionnement |
| R&D-006 | Systèmes distribués | Topologies et autorité des données |
| R&D-007 | Conflits | Stocks, prix, taux, caisses, retours et droits |
| R&D-008 | Continuité | Sauvegarde, restauration, RPO/RTO, alimentation |
| R&D-009 | Matériel | ESC/POS, imprimantes, scanners, tiroirs |
| R&D-010 | Distribution | Installateurs, signature, mises à jour et rollback |

## Méthode et critères
Définir l'autorité par type de donnée, tester coupures, doublons, concurrence, crash, horloges, révocation et restauration. Préserver les transactions validées, rapprocher les données et afficher la fraîcheur des rapports. Ne pas assimiler acceptation par le spouleur à impression physique. Tester les commandes et encaissements séparément. Comparer coût total, licences, sécurité, temps d'intégration et maintenance. Documenter chaque expérience avec versions, données fictives, résultats et limites. Les liens de référence sont des pistes de lecture, non des preuves d'essais réalisés.

## Capitalisation
Extraire progressivement des composants éprouvés : Sync, Desktop, Print, Storage, Security, Backup, Business et UI. Ne pas créer de framework prématurément. Séparer les expérimentations des engagements commerciaux et ne publier aucune information client confidentielle.

## Reprise
Commencer par les POC d'impression et desktop, puis cadrer le hors connexion et comparer serveur local et client local-first. Aucun résultat expérimental ni choix définitif de stack n'est revendiqué.

Note : rédaction assistée par IA ; protocole à approfondir et valider.
