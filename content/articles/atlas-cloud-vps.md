---
title: "ATLAS — Comprendre le Cloud Computing et les VPS"
description: "Comprendre la virtualisation, les modèles Cloud et les responsabilités de l'administrateur Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [cloud, vps, linux, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://csrc.nist.gov/pubs/sp/800/145/final
  - https://docs.kernel.org/virt/kvm/index.html
---

## Objectifs

Distinguer serveur physique, machine virtuelle, conteneur et plateforme de déploiement. Identifier les responsabilités qui restent à la charge de l'administrateur.

## Du client au serveur

Un navigateur envoie une requête HTTP à un serveur, qui renvoie une réponse. Le serveur est un rôle informatique, pas nécessairement un type de matériel. Un même ordinateur peut héberger plusieurs services, distingués notamment par leurs ports.

Le Cloud permet d'accéder à des ressources à la demande. Le NIST distingue cinq caractéristiques : libre-service, accès réseau, mutualisation, élasticité et mesure de la consommation. Un VPS à ressources fixes ne fournit pas nécessairement toute cette élasticité.

## Virtualisation

Un hyperviseur comme KVM permet d'exécuter plusieurs machines virtuelles sur un hôte physique. Chaque VM possède son système invité et son noyau. Les ressources virtuelles ne correspondent pas toujours à du matériel exclusivement réservé : les vCPU peuvent partager les processeurs physiques.

Architecture ATLAS : matériel → hyperviseur → VPS → Ubuntu → Docker → applications. Coolify pilote les déploiements Docker ; il ne remplace ni le noyau ni l'hyperviseur.

## Les modèles de service

| Modèle | Responsabilité principale du client |
| --- | --- |
| IaaS | OS, applications, données, configuration réseau et sécurité |
| PaaS | Applications, données et configuration applicative |
| SaaS | Utilisation, comptes, données et droits d'accès |

Coolify auto-hébergé fournit une expérience de type PaaS, mais nous restons responsables de l'infrastructure sous-jacente.

## Laboratoire : inventorier son VPS

Depuis le PC, utiliser l'alias SSH préalablement configuré :

```bash
ssh atlas
```

Sur le serveur :

```bash
hostname
whoami
cat /etc/os-release
uname -r
systemd-detect-virt
lscpu
free -h
df -h
lsblk
ip addr
ip route
ss -tuln
uptime
```

hostname identifie la machine ; whoami identifie le compte. os-release décrit la distribution, uname le noyau. lscpu inventorie les CPU logiques, free affiche la mémoire et le swap, df l'espace des systèmes de fichiers et lsblk les périphériques bloc. ip addr liste les interfaces ; ip route montre les routes. ss -tuln affiche les sockets TCP et UDP en écoute, sans résolution de noms. uptime affiche notamment la charge moyenne.

Ces commandes sont consultatives. Ne pas publier leurs sorties brutes si elles révèlent des informations d'infrastructure.

## Dimensionner une infrastructure

La RAM doit couvrir les processus applicatifs, bases de données et constructions d'images. Le stockage doit inclure les données persistantes, images, journaux et marge libre. Les performances CPU dépendent aussi de la contention. Mesurer avant d'augmenter les ressources. Un snapshot n'est pas à lui seul une stratégie de sauvegarde indépendante.

## Erreurs fréquentes

Confondre conteneur et VM : les conteneurs Linux partagent normalement le noyau de l'hôte. Confondre disponibilité et durabilité : un serveur accessible peut perdre ses données. Confondre hébergement et administration : louer un VPS ne sécurise pas automatiquement SSH ou les applications.

## Exercice et corrigé

1. Qui installe les mises à jour Ubuntu sur un VPS non administré ? Le client.
2. Quelle commande mesure l'espace libre des systèmes de fichiers ? df -h.
3. Coolify remplace-t-il Docker ? Non, il pilote notamment son utilisation.
4. Une VM dispose-t-elle de son propre noyau ? Oui, contrairement au conteneur Linux ordinaire.

## Références

- [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final)
- [Documentation KVM](https://docs.kernel.org/virt/kvm/index.html)

Article pédagogique assisté par IA. Les commandes supplémentaires constituent des exercices, non des résultats de tests attestés.
