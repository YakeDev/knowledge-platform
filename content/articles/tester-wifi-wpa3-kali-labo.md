---
title: "Tester son Wi-Fi WPA3 avec Kali : du matériel à la fin du labo"
description: "Un parcours complet pour vérifier la carte Wi-Fi, observer son réseau, capturer une reconnexion et comprendre pourquoi WPA3 ne livre pas un mot de passe à RockYou."
date: "2026-12-31"
publishedAt: "2026-12-31T09:28:37.784Z"
topic: cybersecurity
level: Fondamental
tags: [Wi-Fi, Kali Linux, WPA3, SAE, PMF]
concepts: [networks, cryptography]
status: published
license: All-Rights-Reserved
aiAssisted: true
sources:
  - https://wireless.docs.kernel.org/en/latest/en/users/documentation/iw.html
  - https://www.aircrack-ng.org/doku.php?id=airmon-ng
  - https://www.aircrack-ng.org/doku.php?id=airodump-ng
  - https://www.aircrack-ng.org/doku.php?id=aireplay-ng
  - https://source.android.com/docs/core/connect/wifi-wpa3-owe
  - https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-14/config-guide/b_wl_17_14_cg/m_wpa3.html
---

On peut mémoriser une suite de noms — airmon, airodump, aireplay, RockYou — et pourtant se tromper sur ce que l'on capture. C'est particulièrement vrai avec WPA3. Le bon laboratoire commence donc avant la première capture : **Kali dispose-t-il réellement d'une carte Wi-Fi ?** Il se termine lorsque l'interface est revenue à son état normal et que l'on sait expliquer ce que l'expérience a montré.

Ce parcours concerne **ton propre routeur WPA3-Personal et ton propre téléphone de test**. Il ne suppose aucun résultat obtenu à l'avance. Ne publie ni la capture, ni les adresses MAC de tes appareils, ni ton mot de passe.

## Étape 0 — Vérifier que Kali voit une interface Wi-Fi

Dans une machine virtuelle, une connexion Internet ne prouve pas que Kali contrôle la radio Wi-Fi. La VM peut recevoir une carte réseau virtuelle de type Ethernet pendant que l'ordinateur hôte gère le Wi-Fi. Pour écouter les trames 802.11, il faut une carte compatible, souvent un adaptateur Wi-Fi USB attribué directement à la VM.

```bash
iw dev
```

Cherche une ligne comme « Interface wlan0 », suivie du type « managed ». Si la commande ne montre aucune interface Wi-Fi, vérifie si l'adaptateur USB est visible :

```bash
lsusb
```

Voir l'adaptateur dans cette liste ne garantit pas que le pilote fonctionne. Il faut encore que `iw dev` affiche l'interface. Vérifie ensuite que le matériel annonce le mode moniteur :

```bash
iw list
```

Dans « Supported interface modes », cherche « monitor ». Vérifie aussi que la carte peut recevoir la bande utilisée par ton routeur. Note le **nom réel** de ton interface : les exemples suivants utilisent `wlan0`, qui peut être différent chez toi.

**Pourquoi cette étape compte :** les outils ne peuvent pas transformer une carte Ethernet virtuelle en récepteur radio. En cas d'échec, le diagnostic porte d'abord sur l'attribution USB, le pilote et les capacités de la carte.

## Étape 1 — Passer en mode moniteur

En mode « managed », la carte sert normalement à se connecter à un point d'accès. En mode « monitor », elle écoute les trames radio sur un canal sans avoir à rejoindre le réseau. Le mode moniteur n'enlève aucun chiffrement.

```bash
sudo airmon-ng start wlan0
iw dev
```

`airmon-ng` peut créer une interface appelée `wlan0mon`. Lis sa sortie et confirme dans `iw dev` le nom et le type de l'interface créée ; adapte toutes les commandes qui suivent à ce nom. Si un gestionnaire réseau empêche le changement de mode, `sudo airmon-ng check` permet de repérer les processus en conflit. `sudo airmon-ng check kill` peut les arrêter, mais cela coupe aussi la gestion normale de la connexion ; il faudra la relancer à la fin.

## Étape 2 — Voir les réseaux autour de soi

```bash
sudo airodump-ng wlan0mon
```

`airodump-ng` écoute notamment les **trames balises** envoyées par les points d'accès. Repère uniquement ton réseau et relève son SSID, son BSSID et son canal. Le SSID est le nom du réseau ; le BSSID identifie l'interface radio du point d'accès ; le canal indique où écouter. L'affichage peut aussi donner des indications sur les méthodes de sécurité annoncées et montrer des stations associées.

Voir un SSID prouve que tu reçois des trames radio. Cela ne prouve ni que Kali est connecté, ni qu'un mot de passe a été capturé. L'outil change de canal pendant la découverte : il ne reçoit pas toutes les trames de tous les canaux en même temps. Arrête cette vue avec `Ctrl+C`.

Si ton routeur émet sur **5 GHz** et n'apparaît pas, `airodump-ng` explore par défaut surtout les canaux 2,4 GHz. Essaie, avec une carte qui prend en charge le 5 GHz :

```bash
sudo airodump-ng --band abg wlan0mon
```

La prise en charge d'une bande par le routeur n'implique pas sa prise en charge par l'adaptateur Wi-Fi de Kali.

## Étape 3 — Observer seulement son point d'accès

Remplace l'adresse et le canal d'exemple par **ceux de ton routeur**, relevés à l'étape précédente :

```bash
sudo airodump-ng --bssid AA:BB:CC:DD:EE:FF --channel 6 --write wifi-lab wlan0mon
```

Le canal fixé évite de manquer une partie des échanges pendant que l'outil explore d'autres fréquences. `--write` crée des fichiers comme `wifi-lab-01.cap` et `wifi-lab-01.csv` dans le dossier courant. Une capture peut contenir des identifiants d'appareils : conserve-la pour ton analyse locale.

À ce stade, tu sais **où écouter** et **quelles trames tu as reçues**. Tu ne sais pas encore quel mode de sécurité ton téléphone a effectivement négocié. Vérifie dans les paramètres du routeur si le réseau est « WPA3 uniquement » ou « WPA2/WPA3 mixte », puis examine l'indication de sécurité du téléphone connecté. L'annonce du point d'accès et le choix réel du client sont deux choses distinctes.

## Étape 4 — Provoquer une reconnexion contrôlée

Pour observer une nouvelle authentification, désactive puis réactive le Wi-Fi **sur ton propre téléphone de test**, pendant que la capture de l'étape 3 continue. Cette méthode te donne un événement dont tu connais la cause et l'heure, sans interrompre les autres appareils.

`aireplay-ng` peut aussi émettre des trames de désauthentification. Dans un labo où le point d'accès **et le client** t'appartiennent, une démonstration ciblée utilise leur BSSID et l'adresse de la station associée :

```bash
sudo aireplay-ng --deauth 1 -a AA:BB:CC:DD:EE:FF -c 11:22:33:44:55:66 wlan0mon
```

Les deux adresses sont des **exemples à remplacer et à vérifier** ; la seconde doit être celle de ton téléphone, éventuellement privée ou aléatoire. La valeur `1` demande une salve, pas une seule trame radio. N'utilise pas une déconnexion diffusée à tous les clients.

Sur une connexion **WPA3-Personal avec protection des trames de gestion (PMF)**, un client déjà associé doit rejeter la désauthentification falsifiée classique. L'émission d'une trame par Kali ne prouve donc pas que le téléphone l'a acceptée. Si une déconnexion apparaît malgré tout, cherche sa cause et vérifie le mode réellement négocié avant de conclure.

## Étape 5 — Comprendre la capture avant de parler de « craquage »

Dans **WPA2-Personal**, la reconnexion produit un échange permettant de vérifier *hors ligne* des hypothèses de mot de passe, si une capture exploitable a été obtenue. Le mot de passe ne circule pas en clair : le programme teste chaque candidat du dictionnaire en calculant ce que ce candidat aurait dû produire. C'est la logique des démonstrations WPA2 avec RockYou.

**WPA3-Personal** utilise SAE pour établir un secret lors de l'authentification. Observer passivement cet échange ne fournit pas le même moyen de vérifier hors ligne des millions de candidats. Capturer une reconnexion WPA3 ne transforme donc pas RockYou en recette pour retrouver le mot de passe. WPA3 ne dispense pas de choisir une phrase secrète solide ni de tenir le routeur à jour.

Le **mode mixte WPA2/WPA3** mérite une attention particulière : un client ancien peut négocier WPA2 tandis qu'un autre utilise WPA3 sur le même réseau annoncé. Une capture WPA2 d'un appareil n'est pas une preuve que la protection SAE de la connexion WPA3 d'un autre appareil a échoué.

| Observation | Conclusion permise |
|---|---|
| Kali voit `wlan0` | Une interface Wi-Fi est disponible ; ses capacités restent à vérifier. |
| Le SSID apparaît | Le point d'accès est entendu sur un canal radio. |
| Une reconnexion apparaît dans la capture | Des échanges d'authentification ont eu lieu ; le mot de passe n'est pas visible. |
| La trame de désauthentification est envoyée | L'émission a eu lieu ; l'acceptation par le client reste à établir. |
| Le client négocie WPA3-SAE avec PMF | Le scénario classique « capture WPA2 + dictionnaire hors ligne » ne décrit pas cette connexion. |

## Étape 6 — Terminer proprement

Arrête d'abord la capture avec `Ctrl+C`, puis supprime l'interface de surveillance créée au début :

```bash
sudo airmon-ng stop wlan0mon
iw dev
```

Si tu avais utilisé `airmon-ng check kill`, relance le gestionnaire réseau :

```bash
sudo systemctl restart NetworkManager
```

Vérifie que ton interface habituelle peut de nouveau se connecter. Les fichiers `wifi-lab-01.*` restent dans le dossier courant jusqu'à ce que tu choisisses de les conserver ou de les supprimer.

## Trois lectures pour comprendre ce que tu as fait

- **Obligatoire — [Documentation Aircrack-ng : airmon-ng](https://www.aircrack-ng.org/doku.php?id=airmon-ng) et [airodump-ng](https://www.aircrack-ng.org/doku.php?id=airodump-ng)** : identifier le mode de la carte, le canal, les trames capturées et les fichiers produits. Relie chaque option utilisée à une observation réelle.
- **Obligatoire — [Android Open Source Project : WPA3 et Wi-Fi Enhanced Open](https://source.android.com/docs/core/connect/wifi-wpa3-owe)** : retenir pourquoi SAE change la résistance aux essais de dictionnaire hors ligne. Reviens ensuite à ta capture et distingue ce qui est visible de ce qui est vérifiable.
- **Facultatif — [Cisco : configuration WPA3](https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-14/config-guide/b_wl_17_14_cg/m_wpa3.html)** et [documentation Aircrack-ng : aireplay-ng](https://www.aircrack-ng.org/doku.php?id=aireplay-ng) : approfondir le mode mixte, PMF et le sens d'une trame émise.

L'objectif du labo est atteint lorsque tu peux répondre, à partir de tes propres observations, à trois questions : **quelle interface Kali contrôlait-il ? quel mode ton téléphone a-t-il négocié ? qu'est-ce que la capture permet réellement de déduire du mot de passe ?**

*Note éditoriale : article pédagogique rédigé avec assistance IA à partir de documentation technique. Aucune capture ni aucun résultat expérimental personnel n'est revendiqué.*
