---
title: "ATLAS — Nginx privé, tunnel SSH et bind mount Docker"
description: "Déployer un serveur web de test, y accéder sans publier de port web public et séparer les fichiers du conteneur."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [docker, nginx, ssh, reseaux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.docker.com/engine/storage/bind-mounts/
  - https://docs.docker.com/engine/network/port-publishing/
  - https://man.openbsd.org/ssh
---

## Trois responsabilités différentes

Nginx sert les fichiers web, Docker fournit son environnement d'exécution et SSH permet d'accéder à un service privé depuis une autre machine. Le bind mount, lui, relie un répertoire du système hôte à un emplacement dans le conteneur.

Architecture : navigateur du PC → tunnel SSH → loopback du VPS (8080) → Nginx (80). Pour les fichiers : dossier du VPS → bind mount → répertoire web Nginx.

## Lancer le serveur web de test

Sur un VPS de laboratoire disposant de Docker, vérifier que le nom atlas-nginx et le port 8080 sont disponibles.

```bash
sudo docker ps -a
sudo ss -ltn
sudo docker run -d --name atlas-nginx -p 127.0.0.1:8080:80 nginx:alpine
sudo docker ps
curl -I http://127.0.0.1:8080
```

L'option -d détache le client du conteneur ; --name attribue un nom stable. La publication associe le port 8080 de l'hôte, limité à loopback, au port 80 du conteneur. Sur Docker récent, cela évite une écoute publique de ce port ; les versions antérieures à 28 présentent une réserve pour les hôtes du même réseau L2. Ne pas généraliser ce réglage à des configurations réseau non standard.

HTTP 200 confirme que le serveur répond. Dans ATLAS, ce résultat a été observé. Une faute de syntaxe dans l'URL a produit une erreur de résolution de nom ; il a fallu corriger l'adresse complète, et non réinstaller Nginx.

## Accéder depuis son PC

Dans un terminal local PowerShell ou Bash, remplacer 203.0.113.10 par l'adresse réelle du VPS :

```bash
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@203.0.113.10
```

L'option -N évite d'ouvrir un shell distant ; -L crée un transfert local. Le premier port est celui du PC, la deuxième adresse est interprétée côté serveur. Si le port local est occupé, choisir par exemple 8081 comme premier port. Garder la session ouverte et visiter http://127.0.0.1:8080 sur le PC.

Le terminal silencieux n'est pas nécessairement bloqué. Le test ATLAS a affiché la page d'accueil Nginx dans le navigateur. Fermer le tunnel supprime ce chemin d'accès, mais n'arrête pas le conteneur. Une vraie coupure réseau ne se résout pas par une simple option SSH ; les keepalives peuvent cependant aider dans certains cas d'inactivité.

## Préparer sa propre page HTML

Sur le VPS, créer un dossier de laboratoire dédié. Ne pas écraser un fichier existant contenant des données utiles.

```bash
mkdir -p ~/atlas-web
cd ~/atlas-web
nano index.html
```

```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>ATLAS</title></head>
<body>
  <h1>PROJECT ATLAS</h1>
  <p>Mon premier site web avec Docker.</p>
</body>
</html>
```

Dans Nano : Ctrl+O puis Entrée pour enregistrer, Ctrl+X pour quitter.

## Associer les fichiers au conteneur

Les commandes suivantes remplacent exclusivement le conteneur de test atlas-nginx créé ci-dessus. Elles ne sont pas une procédure de mise à jour d'un service de production. Vérifier d'abord le fichier et l'identité du conteneur.

```bash
ls -lh ~/atlas-web/index.html
sudo docker inspect atlas-nginx --format '{{.Config.Image}}'
sudo docker stop atlas-nginx
sudo docker rm atlas-nginx
sudo docker run -d --name atlas-nginx \
  -p 127.0.0.1:8080:80 \
  --mount "type=bind,src=$HOME/atlas-web,dst=/usr/share/nginx/html,readonly" \
  nginx:alpine
curl http://127.0.0.1:8080
```

La variante initiale du laboratoire utilisait -v "$HOME/atlas-web:/usr/share/nginx/html:ro". Le choix --mount est plus explicite et échoue si le dossier source manque. Le conteneur lit les fichiers depuis l'hôte ; ce n'est pas une copie. Le mode lecture seule protège le dossier contre les écritures de ce conteneur, pas contre les modifications sur l'hôte. Les fichiers masquent le contenu d'origine de ce répertoire dans l'image.

## Expérience de persistance

Modifier index.html depuis l'hôte avec Nano. Actualiser le navigateur sans recréer le conteneur. Vérifier que le texte modifié apparaît ; si nécessaire utiliser Ctrl+F5 et curl. Cette manipulation doit encore être confirmée dans ATLAS. Le résultat attendu est la mise à jour du contenu servi, grâce au bind mount, indépendamment du tunnel.

Un bind mount n'est pas un volume nommé géré par Docker et aucun des deux n'est une sauvegarde. Pour les bases de données, prévoir un stockage durable, des sauvegardes cohérentes et des tests de restauration. La couche d'écriture interne d'un conteneur disparaît lors de sa suppression.

## Questions et corrigé

1. Si le tunnel ferme, Nginx s'arrête-t-il ? Non, seul l'accès via ce tunnel est interrompu.
2. Modifier le HTML exige-t-il de recréer le conteneur ? Non, si le bind mount est correctement configuré et que Nginx sert ce fichier.
3. Supprimer le conteneur supprime-t-il le fichier sur l'hôte ? Non, ce fichier est indépendant.
4. Que signifie :ro ? Lecture seule depuis le conteneur.

## Références

- [Bind mounts](https://docs.docker.com/engine/storage/bind-mounts/)
- [Publication des ports](https://docs.docker.com/engine/network/port-publishing/)
- [Manuel OpenSSH](https://man.openbsd.org/ssh)

Note : rédaction assistée par IA à partir d'un laboratoire réel anonymisé. Les manipulations non encore confirmées sont signalées explicitement.
