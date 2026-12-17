---
title: "ATLAS — IP, TCP, UDP et ports"
description: "Comprendre ip, tcp, udp et ports et pratiquer le diagnostic sur une infrastructure Linux."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [linux, reseaux, securite, devops, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://man7.org/linux/man-pages/man8/ip.8.html
---

## Du paquet à l'application
IP assure l'adressage et le routage ; TCP fournit un flux fiable et ordonné, UDP transporte des datagrammes sans garantie intégrée de livraison. Un port identifie un point de communication du transport. Une adresse privée n'est pas directement routable sur Internet.
Un préfixe /24 correspond à 24 bits réseau : 192.168.1.0/24 couvre 256 adresses, dont généralement 254 utilisables par des hôtes sur un réseau classique.

## Observer son VPS
```bash
ip -br addr
ip route
ip route get 203.0.113.10
ss -ltn
ss -lun
```
La route par défaut indique le prochain saut lorsque aucune route plus spécifique ne correspond. ss distingue les sockets TCP et UDP. Une écoute sur 127.0.0.1 est locale ; 0.0.0.0 désigne toutes les interfaces IPv4, sous réserve du filtrage.

## Diagnostic
TCP commence normalement par SYN, SYN-ACK, ACK. Un rejet peut provoquer un RST ou un message ICMP ; un filtrage silencieux peut provoquer un timeout. Ces symptômes ne suffisent pas à identifier la cause.
Sur son propre serveur, sudo tcpdump -ni any -c 20 'tcp port 22' permet d'observer un échantillon limité de trafic SSH. Ne pas publier les captures brutes.

## Exercice corrigé
Un service écoute sur 127.0.0.1:8080 : est-il directement accessible par l'adresse publique ? Normalement non. Pourquoi ping ne valide-t-il pas SSH ? ICMP et TCP sont des protocoles différents.

## Référence

https://man7.org/linux/man-pages/man8/ip.8.html

Rédaction assistée par IA. Les exercices non explicitement validés restent des résultats attendus.
