---
title: "ATLAS — Maîtriser le terminal et les fichiers Linux"
description: "Comprendre les chemins, les commandes et les redirections."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, vps, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://www.gnu.org/software/bash/manual/
---

## Le shell
Le terminal affiche une interface textuelle ; Bash interprète les commandes. Une commande comporte un programme, des options et des arguments. Un chemin absolu commence à la racine / ; un chemin relatif dépend du dossier courant.

## Laboratoire sans privilèges
```bash
mkdir -p ~/atlas-lab
cd ~/atlas-lab
pwd
printf 'ATLAS\n' > notes.txt
ls -lah
cat notes.txt
cp notes.txt copie.txt
mv copie.txt archive.txt
grep -n ATLAS archive.txt
find . -type f
```
mkdir -p crée les dossiers manquants ; pwd affiche le chemin courant ; ls -lah affiche les fichiers cachés, détails et tailles lisibles. cp copie, mv déplace ou renomme. grep -n affiche les lignes correspondantes et leur numéro. find parcourt l'arborescence.

## Flux et redirections
Le descripteur 0 est l'entrée standard, 1 la sortie standard, 2 la sortie d'erreur. > écrase un fichier, >> ajoute à la fin. Le tube | transmet la sortie standard au programme suivant.
```bash
printf 'Linux\nDocker\n' >> notes.txt
grep -i linux notes.txt | wc -l
```
Le résultat attendu est 1 lors de la première exécution. Répéter la commande d'ajout modifie le résultat.

## Arborescence
/etc contient généralement les configurations ; /var les données variables et journaux ; /home les dossiers utilisateurs ; /root le dossier personnel de root ; /proc expose des informations du noyau. Ne pas modifier ces emplacements sans comprendre leur rôle.

## Dépannage
Utiliser pwd et ls avant toute suppression. Les espaces dans les noms nécessitent des guillemets. Ctrl+C interrompt généralement le programme au premier plan ; dans Nano, Ctrl+O enregistre et Ctrl+X quitte.

## Exercice corrigé
Quelle différence entre > et >> ? Écrasement contre ajout. Pourquoi éviter sudo pour ce laboratoire ? Les fichiers personnels ne nécessitent pas de privilèges administrateur.

## Référence

https://www.gnu.org/software/bash/manual/

Rédaction assistée par IA. Les exercices proposés ne constituent pas des tests attestés.
