---
title: "ATLAS — Sécurité et maintenance Docker"
description: "Comprendre et pratiquer sécurité et maintenance docker dans un laboratoire Docker."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/engine/security/
---

## Surface d'attaque
Le socket Docker et l'appartenance au groupe docker donnent généralement des privilèges équivalents à root. Ne pas exposer le démon sans authentification. Éviter privileged, les montages de chemins sensibles et les capacités inutiles.

## Inventaire
```bash
sudo docker version
sudo docker ps
sudo docker stats --no-stream
sudo docker system df
sudo docker network ls
sudo docker volume ls
```
Ces commandes permettent d'observer versions, ressources et stockage. Ne pas publier les sorties contenant des détails privés. Examiner les images, les utilisateurs d'exécution, les montages et les ports de chaque service.

## Laboratoire de réduction des privilèges
```bash
sudo docker run --rm --read-only --cap-drop=ALL --security-opt=no-new-privileges --user 1000:1000 alpine id
```
Cette commande illustre un système de fichiers racine en lecture seule, la suppression des capacités et un UID non root. Une application réelle peut nécessiter des dossiers temporaires ou des capacités spécifiques : tester avant déploiement.

## Réseau et maintenance
Docker peut installer des règles de publication qui ne suivent pas les attentes UFW. Vérifier les ports depuis une machine autorisée extérieure, ainsi que le backend de filtrage. Limiter les bases de données aux réseaux internes. Mettre à jour images et moteur après sauvegarde, tester en préproduction et prévoir un retour arrière. Ne pas exécuter de prune global sur un serveur de production sans inventaire.

## Exercice corrigé
Pourquoi un conteneur non root n'élimine-t-il pas tous les risques ? Il partage encore des ressources du noyau et peut contenir des vulnérabilités. Pourquoi une image mise à jour ne modifie-t-elle pas un conteneur existant ? Il faut recréer celui-ci avec la nouvelle image.

## Référence

https://docs.docker.com/engine/security/

Rédaction assistée par IA. Les exercices proposés ne sont pas des tests attestés.
