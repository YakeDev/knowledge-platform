# Collection ATLAS — Cloud Infrastructure & DevOps

Objectif : transformer les expérimentations d'administration système en articles indépendants et en un guide intégral reproductible. Les exemples publics utilisent 203.0.113.10 (adresse de documentation), des noms génériques et aucun secret.

## Programme éditorial

| Volume | Chapitres prévus |
| --- | --- |
| I — Linux | 01 Cloud/VPS/serveurs dédiés ; 02 provisionnement ; 03 terminal et fichiers ; 04 SSH ; 05 utilisateurs, groupes et permissions ; 06 APT et noyau ; 07 processus, systemd et logs ; 08 ressources et SWAP ; 09 tmux |
| II — Réseaux et sécurité | 10 IP/TCP/UDP/ports ; 11 UFW ; 12 Ed25519 ; 13 durcissement SSH et Fail2ban ; 14 KVM/rescue ; 15 DNS/HTTP/TLS |
| III — Docker | 16 conteneurs et VM ; 17 installation ; 18 images et conteneurs ; 19 Dockerfile ; 20 volumes et bind mounts ; 21 réseaux et publication de ports, tunnel SSH ; 22 Compose ; 23 sécurité et maintenance |
| IV — Coolify | 24 principes et limites ; 25 installation et sécurité ; 26 GitHub ; 27 Next.js ; 28 PostgreSQL ; 29 reverse proxy et HTTPS ; 30 plusieurs applications ; 31 CI/CD |
| V — Exploitation | 32 monitoring ; 33 sauvegardes et restauration ; 34 incidents ; 35 performance et coûts ; 36 Ansible/Terraform ; 37 scalabilité et disponibilité |

Un guide transversal reliera les chapitres, de l'achat du VPS à la restauration d'une application.

## Registre des expériences

- Validé : SSH depuis un client mobile, changement du mot de passe initial, mises à jour APT, redémarrage et contrôle du noyau, UFW avec reconnexion, génération Ed25519 côté client, installation de la clé publique et contrôle Accepted publickey dans les logs.
- Validé : tmux sur le serveur, détachement et récupération après déconnexion, reprise depuis un autre appareil. Incident : confusion entre terminal local et distant, commande attach et non attached, watch bloquant la saisie jusqu'à Ctrl+C.
- Validé : SWAP de 4 Gio sur ext4, permissions 600, mkswap, swapon, sauvegarde fstab, ajout de l'entrée et daemon-reload. Redémarrage de validation restant à faire.
- Validé : dépôt Docker CE avec clé de signature, apt update avant apt-cache policy, contrôle des paquets, installation Engine/Compose/Buildx, service actif, hello-world, images et conteneurs arrêtés.
- Validé : Nginx en conteneur avec publication sur loopback, curl HTTP 200, accès depuis navigateur via tunnel SSH. Incident : déconnexion SSH puis récupération ; correction de l'URL curl ; tunnel -N silencieux.
- En cours : bind mount HTML en lecture seule ; l'actualisation sans recréation et la persistance après remplacement restent à confirmer.
- À tester : volumes nommés, Compose pratique, accès KVM authentifié, clé Windows indépendante, durcissement SSH, contrôle du filtrage Docker, Coolify, DNS/TLS, déploiement et restauration.

## Exigences pédagogiques

Pour chaque chapitre : objectifs, théorie, fonctionnement, commandes commentées (machine locale ou distante), résultat attendu, erreurs réellement rencontrées, exercice, corrigé, aide-mémoire, références primaires. Distinguer résultats observés et extensions à tester. Ne jamais présenter un test non effectué comme réussi.

## Publication

Respecter les métadonnées, la validation CI, la licence éditoriale et la revue avant fusion. Les brouillons sont publics sur GitHub mais exclus du catalogue du site. Ne pas publier de données privées. Cette collection n'est pas encore un parcours interactif intégré au Knowledge Graph.
