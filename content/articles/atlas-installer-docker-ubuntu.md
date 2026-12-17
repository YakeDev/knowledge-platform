---
title: "ATLAS — Installer Docker Engine sur un VPS Ubuntu"
description: "Comprendre le rôle de Docker, installer son moteur depuis le dépôt officiel et vérifier son fonctionnement."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, ubuntu, vps, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/engine/install/ubuntu/
  - https://docs.docker.com/engine/network/port-publishing/
---

## Pourquoi Docker ?

Un serveur peut héberger plusieurs applications ayant des dépendances différentes. Une image Docker fournit un modèle reproductible ; un conteneur en est une instance. Les conteneurs Linux partagent normalement le noyau de l'hôte, contrairement à des machines virtuelles complètes. L'isolation n'est cependant pas une garantie absolue de sécurité.

Docker CLI transmet les demandes au démon dockerd, qui s'appuie sur des composants d'exécution comme containerd et runc. Buildx aide à construire les images ; Compose décrit plusieurs services et leurs relations.

## Préparer Ubuntu 24.04

Toutes les commandes de cette section sont à exécuter sur le VPS, dans un terminal Bash distant. Disposer d'un compte sudo, de sauvegardes et d'un accès de secours. Sur une machine déjà utilisée, inventorier les services et les données avant toute modification.

```bash
cat /etc/os-release
dpkg --print-architecture
sudo apt update
sudo apt install ca-certificates curl
dpkg -l | grep -E '^ii.*(docker|containerd|runc|podman)'
```

La dernière commande est un inventaire, pas une instruction de suppression. Si des paquets apparaissent, examiner les conflits listés dans la documentation Docker et préserver les services existants. Ne pas retirer containerd ou un autre moteur aveuglément.

## Ajouter une source de confiance

```bash
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
ls -lh /etc/apt/keyrings/docker.asc
```

La clé publique permet à APT de vérifier les signatures des métadonnées. Elle est distincte des clés privées d'authentification SSH. En cas d'échec de téléchargement, ne pas poursuivre ni désactiver la vérification des signatures.

Pour Ubuntu 24.04 (Noble) uniquement, configurer le dépôt si aucune source Docker n'existe déjà :

```bash
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: noble
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt update
apt-cache policy docker-ce | head -n 8
```

Le champ Candidate doit contenir une version issue du dépôt attendu. Dans l'expérience ATLAS, l'oubli d'apt update avait laissé Candidate à (none). La priorité APT 500 n'est pas une erreur HTTP.

## Installer puis vérifier

Si tmux est disponible, créer ou reprendre une session sur le serveur afin que l'installation ne dépende pas de la connexion du client. Arrêter tout programme interactif en cours avant de saisir les commandes.

```bash
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
docker --version
docker compose version
docker buildx version
sudo systemctl status docker --no-pager
sudo docker run hello-world
```

Lire le récapitulatif APT avant de confirmer. Un état active (running) confirme que le démon est démarré ; Hello from Docker! vérifie aussi la création et l'exécution d'un conteneur ainsi que le téléchargement de l'image si elle est absente. Ce test a réussi dans ATLAS. La version installée varie avec la date et le dépôt.

## Inspecter le résultat

```bash
sudo docker image ls
sudo docker ps
sudo docker ps -a
```

Le conteneur hello-world s'arrête après son travail ; Exited (0) indique une fin normale. Son image peut rester locale et être réutilisée par une nouvelle instance. Avec la politique de téléchargement par défaut, Docker ne télécharge pas à nouveau une image déjà disponible.

## Sécurité et limites

L'accès au démon Docker est très privilégié. Conserver sudo pour les exercices plutôt que distribuer le groupe docker sans analyse. Ne pas exposer le socket Docker. Les ports publiés peuvent contourner certaines règles UFW ; vérifier le filtrage et limiter les services de test à loopback. Coolify n'est pas encore installé ni validé dans cette expérience.

## Révision

1. Pourquoi faut-il apt update après l'ajout du dépôt ?
2. Quelle différence entre image et conteneur ?
3. Pourquoi hello-world apparaît-il dans docker ps -a et non docker ps ?

Corrigé : actualiser l'index ; modèle et instance ; le processus s'est terminé normalement.

## Références

- [Installation officielle Ubuntu](https://docs.docker.com/engine/install/ubuntu/)
- [Publication des ports](https://docs.docker.com/engine/network/port-publishing/)

Note : synthèse d'une expérimentation réelle, rédigée avec assistance IA et anonymisée. Les vérifications supplémentaires sont des exercices proposés, non des résultats observés.
