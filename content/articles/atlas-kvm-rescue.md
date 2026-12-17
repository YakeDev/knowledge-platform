---
title: "ATLAS — Console KVM et mode Rescue"
description: "Comprendre console kvm et mode rescue et pratiquer le diagnostic sur une infrastructure Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, reseaux, securite, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://help.ovhcloud.com/
---

## Deux chemins de récupération
La console distante du fournisseur permet, selon l'offre, d'interagir avec la machine sans dépendre de SSH. Le mode Rescue démarre un environnement de secours distinct du système installé. Les modalités et identifiants dépendent du fournisseur ; vérifier sa documentation avant intervention.

## Préparer un incident
Avant de modifier SSH, vérifier que le compte fournisseur est accessible, protégé par MFA et que la console fonctionne. Conserver des sauvegardes indépendantes. Un snapshot peut aider au retour arrière mais ne garantit pas une restauration applicative cohérente.

## Inventaire en mode secours
Dans un environnement Rescue autorisé :
```bash
lsblk -f
blkid
findmnt
```
Identifier le système de fichiers par ses caractéristiques, pas par un nom de disque supposé. LVM, chiffrement et RAID peuvent nécessiter des étapes spécifiques. Ne pas formater ni exécuter fsck sur un système monté. Pour une partition ext4 identifiée, une inspection en lecture seule peut utiliser mount -o ro,noload avec le périphérique exact et un point de montage dédié ; noload évite la relecture du journal mais peut présenter un état incohérent après arrêt brutal.

## Retour au service
Sauvegarder les fichiers avant correction, restaurer une configuration connue, démonter proprement, sélectionner le démarrage normal chez le fournisseur puis vérifier SSH et les services. Un chroot ou une réparation de disque exige une procédure adaptée au système réel.

## Exercice corrigé
Pourquoi la console de secours est-elle importante avant UFW ? Elle offre un autre chemin si le filtrage bloque SSH. Le mode Rescue utilise-t-il nécessairement les mêmes identifiants que le VPS ? Non. L'accès Rescue complet reste un exercice à valider dans ATLAS.

## Référence

https://help.ovhcloud.com/

Rédaction assistée par IA. Les exercices non explicitement validés restent des résultats attendus.
