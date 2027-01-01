---
title: "Peut-on retrouver son mot de passe Wi-Fi ? De WPA à WPA3, le labo complet"
description: "Comprendre WPA, capturer et lire un échange Wi-Fi sous Kali, puis tester des dictionnaires dans un labo WPA2 pour voir où la méthode s’arrête avec WPA3."
date: "2026-12-31"
publishedAt: "2026-12-31T09:28:37.784Z"
topic: cybersecurity
level: Fondamental
tags: [Wi-Fi, Kali Linux, WPA2, WPA3, dictionnaires, SAE]
concepts: [networks, cryptography]
status: published
license: All-Rights-Reserved
aiAssisted: true
sources:
  - https://wireless.docs.kernel.org/en/latest/en/users/documentation/iw.html
  - https://www.aircrack-ng.org/doku.php?id=airmon-ng
  - https://www.aircrack-ng.org/doku.php?id=airodump-ng
  - https://www.aircrack-ng.org/doku.php?id=aireplay-ng
  - https://www.aircrack-ng.org/doku.php?id=deauthentication
  - https://source.android.com/docs/core/connect/wifi-wpa3-owe
  - https://www.aircrack-ng.org/doku.php?id=aircrack-ng
  - https://www.wireshark.org/docs/wsug_html_chunked/ChIOOpenSection.html
  - https://www.wireshark.org/docs/wsug_html_chunked/Ch80211Keys.html
  - https://www.kali.org/tools/wordlists/
  - https://www.kali.org/tools/seclists/
  - https://github.com/danielmiessler/SecLists
  - https://github.com/berzerk0/Probable-Wordlists
  - https://github.com/digininja/CeWL
  - https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-14/config-guide/b_wl_17_14_cg/m_wpa3.html
---

La question est tentante : « Si je capte la reconnexion de mon téléphone au Wi-Fi, puis-je retrouver son mot de passe ? » Elle conduit vite à quatre noms — airmon-ng, airodump-ng, aireplay-ng, RockYou — et à une recette qui semble fonctionner partout. Mais il manque le cœur de l'enquête : **quelles informations la capture contient-elle, et permettent-elles de vérifier un mot de passe proposé ?**

Nous allons partir de zéro, jusqu'à l'essai d'un dictionnaire et à l'interprétation du résultat. Le protocole détermine la réponse : **en WPA2-Personal**, un échange exploitable peut permettre des essais hors ligne ; **en WPA3-Personal uniquement**, SAE change cette propriété. Pour apprendre les deux cas, utilise ton propre routeur WPA3 et, si tu veux tester concrètement un dictionnaire, un **réseau WPA2 de laboratoire séparé**, avec un appareil de test qui t'appartient. Aucun résultat n'est supposé à l'avance ; aucun mot de passe personnel ne doit être publié.

## Avant le labo — Que désigne WPA ?

**WPA** signifie *Wi-Fi Protected Access*. Le Wi-Fi transporte des trames par radio ; WPA désigne une famille de protections qui définit comment un appareil s'authentifie auprès d'un point d'accès et comment les échanges sont chiffrés. **WEP**, son prédécesseur, appartient à une autre génération, aujourd'hui dépassée.

| Génération | Idée à retenir pour un réseau personnel |
|---|---|
| WEP | Ancien mécanisme, insuffisant pour sécuriser un réseau actuel. |
| WPA | Étape de transition historique, notamment associée à TKIP. |
| WPA2-Personal | La phrase secrète partagée sert à dériver des clés ; une capture adaptée peut permettre de tester des hypothèses hors ligne. |
| WPA3-Personal | SAE remplace l'authentification WPA2 par clé prépartagée ; la protection PMF empêche la désauthentification falsifiée classique après association. |

Le mot de passe que tu tapes sur ton téléphone n'est **pas envoyé tel quel sur les ondes**. En WPA2, téléphone et routeur utilisent ce secret partagé pour calculer des clés et réaliser un échange appelé *4-way handshake*. La capture de cet échange peut servir à vérifier un mot de passe candidat : l'outil recalcule la valeur attendue, puis compare. Il ne « lit » pas le mot de passe dans les paquets.

En WPA3-Personal, l'authentification passe d'abord par **SAE** (*Simultaneous Authentication of Equals*), qui établit un secret propre à la connexion. On peut observer des échanges, mais une simple capture passive ne fournit pas le même test hors ligne de candidats qu'en WPA2. **PMF** (*Protected Management Frames*) protège certaines trames de gestion après l'association, notamment contre la fausse déconnexion utilisée dans de nombreuses démonstrations WPA2. Le mode **WPA2/WPA3 mixte** peut accepter les deux méthodes : il faudra identifier celle que ton téléphone a réellement utilisée. Nous parlons ici du mode *Personal* ; WPA-Enterprise suit un autre modèle d'authentification.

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

> **Nota bene — le message « monitor mode enabled » ne suffit pas.** Vérifie la sortie de `iw dev` juste après l'activation : `type monitor` confirme le mode actuel ; `type managed` signifie que la carte est encore ou de nouveau en mode client. `airmon-ng` peut garder le nom `wlan0` (comme dans ce labo) ou créer `wlan0mon`. Le nom, à lui seul, ne prouve rien : utilise le nom effectivement affiché par `iw dev` pour les commandes suivantes. Ici, les exemples emploient `wlan0` ; remplace-le par `wlan0mon` si c'est le nom que tu vois.

Si `iw dev` indique `managed` malgré le message d'`airmon-ng`, vérifie les processus en conflit avec `sudo airmon-ng check`. `NetworkManager` ou `wpa_supplicant` peuvent reprendre la carte et rétablir le mode client. Pour un test où l'adaptateur t'appartient, `sudo airmon-ng check kill` arrête ces processus ; **la connexion Wi-Fi de Kali est alors coupée**. Relance `sudo airmon-ng start wlan0`, puis `iw dev` ; poursuis seulement si le type affiché est `monitor`. Avec un seul adaptateur, Kali ne peut généralement pas l'utiliser en même temps pour sa connexion Wi-Fi habituelle et pour cette écoute. Ne lance pas `check kill` si ta session distante dépend de ce Wi-Fi.

## Étape 2 — Voir les réseaux autour de soi

```bash
sudo airodump-ng wlan0
```

`airodump-ng` écoute notamment les **trames balises** envoyées par les points d'accès. Dans sa liste, repère **uniquement ton propre réseau** et note les champs suivants :

| Colonne affichée | Ce que tu lis | Ce que tu dois faire |
|---|---|---|
| `ESSID` | Nom du réseau Wi-Fi, souvent appelé **SSID**. | Cherche le nom que tu as donné à **ton** réseau ; il sera différent de l'exemple de quelqu'un d'autre. Deux points d'accès peuvent afficher le même nom : le SSID seul ne suffit pas à les distinguer. |
| `BSSID` | Adresse de l'interface radio du point d'accès, par exemple `AA:BB:CC:DD:EE:FF`. | Relève **celle de ton propre point d'accès** et vérifie-la dans ses paramètres si plusieurs lignes ont le même SSID. L'adresse de l'exemple n'est pas une adresse à copier. |
| `CH` | Canal utilisé, par exemple `6`. | Recopie **le canal de la même ligne** que le BSSID choisi ; ton canal peut être différent et peut changer si le routeur le choisit automatiquement. |
| `STATION` dans la liste inférieure | Adresse radio d'un appareil client associé ou observé. | Pour la démonstration ciblée facultative, identifie **ton propre téléphone de test** ; son adresse Wi-Fi peut être aléatoire et différente selon le réseau. |

La liste peut aussi indiquer des protections annoncées (`ENC`, `CIPHER`, `AUTH`). Elle ne prouve pas à elle seule quelle méthode un téléphone a réellement négociée.

Voir un SSID prouve que tu reçois des trames radio. Cela ne prouve ni que Kali est connecté, ni qu'un mot de passe a été capturé. L'outil change de canal pendant la découverte : il ne reçoit pas toutes les trames de tous les canaux en même temps. Arrête cette vue avec `Ctrl+C`.

Si ton routeur émet sur **5 GHz** et n'apparaît pas, `airodump-ng` explore par défaut surtout les canaux 2,4 GHz. Essaie, avec une carte qui prend en charge le 5 GHz :

```bash
sudo airodump-ng --band abg wlan0
```

La prise en charge d'une bande par le routeur n'implique pas sa prise en charge par l'adaptateur Wi-Fi de Kali.

## Étape 3 — Observer seulement son point d'accès

Exemple de commande à adapter : remplace `AA:BB:CC:DD:EE:FF` par **le BSSID vérifié de ton point d'accès**, et `6` par **le canal de cette même ligne** dans `airodump-ng`. Le nom du réseau (SSID/ESSID) n'est pas écrit dans cette commande : le filtre utilise le BSSID. Vérifie aussi que `iw dev` indique toujours `type monitor` et adapte `wlan0` si le nom réel est différent :

```bash
sudo airodump-ng --bssid AA:BB:CC:DD:EE:FF --channel 6 --write wifi-lab wlan0
```

Ici, `--bssid` limite la capture à ce point d'accès, `--channel 6` fixe le canal pour ne pas manquer une partie des échanges, `--write wifi-lab` donne un **préfixe de fichier**, et `wlan0` est l'interface en mode moniteur. Le préfixe crée des fichiers comme `wifi-lab-01.cap` et `wifi-lab-01.csv` dans le dossier courant ; ce n'est pas le SSID. Une capture peut contenir des identifiants d'appareils : conserve-la pour ton analyse locale.

À ce stade, tu sais **où écouter** et **quelles trames tu as reçues**. Tu ne sais pas encore quel mode de sécurité ton téléphone a effectivement négocié. Vérifie dans les paramètres du routeur si le réseau est « WPA3 uniquement » ou « WPA2/WPA3 mixte », puis examine l'indication de sécurité du téléphone connecté. L'annonce du point d'accès et le choix réel du client sont deux choses distinctes.

## Étape 4 — Provoquer une reconnexion contrôlée

Pour observer une nouvelle authentification, désactive puis réactive le Wi-Fi **sur ton propre téléphone de test**, pendant que la capture de l'étape 3 continue. Cette méthode te donne un événement dont tu connais la cause et l'heure, sans interrompre les autres appareils.

`aireplay-ng` peut aussi émettre des trames de désauthentification. Dans un labo où le point d'accès **et le client** t'appartiennent, cette démonstration facultative cible seulement ton téléphone de test. La capture de l'étape 3 doit rester ouverte sur **le canal de ton point d'accès** dans un autre terminal. Remplace les deux adresses ci-dessous par celles que tu viens de vérifier :

```bash
sudo aireplay-ng --deauth 1 -a AA:BB:CC:DD:EE:FF -c 11:22:33:44:55:66 wlan0
```

| Élément de la commande | Signification |
|---|---|
| `sudo` | Exécute l'outil avec les privilèges nécessaires pour émettre des trames. |
| `aireplay-ng --deauth 1` | Demande **un groupe** de désauthentification, et non une seule trame. Dans le cas ciblé décrit par [Aircrack-ng](https://www.aircrack-ng.org/doku.php?id=deauthentication), un groupe envoie **128 trames au total : 64 vers le point d'accès et 64 vers le client**. La quantité reçue peut différer. La valeur `0` demanderait un envoi continu : ne l'utilise pas ici. |
| `-a AA:BB:CC:DD:EE:FF` | `-a` désigne le **BSSID du point d'accès** de ton labo. Cette adresse n'est qu'un exemple. |
| `-c 11:22:33:44:55:66` | `-c` désigne **l'adresse de ton téléphone client** dans `aireplay-ng`. Son adresse peut être privée ou aléatoire. **Attention :** dans `airodump-ng`, `-c` signifie *canal* ; les options dépendent de l'outil. |
| `wlan0` | Nom réel de l'interface en mode moniteur, à vérifier avec `iw dev`. |

Le nombre de trames **émises** ne prouve pas que le téléphone s'est déconnecté. Ne supprime pas `-c` : sans client précis, la commande pourrait viser tous les appareils associés au point d'accès. Observe uniquement tes appareils de test et arrête-toi après cet essai limité.

Sur une connexion **WPA3-Personal avec protection des trames de gestion (PMF)**, un client déjà associé doit rejeter la désauthentification falsifiée classique. L'émission d'une trame par Kali ne prouve donc pas que le téléphone l'a acceptée. Si une déconnexion apparaît malgré tout, cherche sa cause et vérifie le mode réellement négocié avant de conclure.

## Étape 5 — Enregistrer, retrouver et lire la capture

La commande précédente écrit un fichier de trames `wifi-lab-01.cap` et un résumé `wifi-lab-01.csv` dans le dossier où tu as lancé `airodump-ng`. Après la reconnexion, arrête la capture avec `Ctrl+C`, puis vérifie que les fichiers existent :

```bash
ls -lh wifi-lab-01.*
capinfos wifi-lab-01.cap
```

`capinfos` indique entre autres la durée et le nombre de paquets. Un fichier qui existe ne garantit pas que l'échange recherché y figure. Ouvre `wifi-lab-01.cap` dans **Wireshark** avec « Fichier → Ouvrir » ; dans la barre de filtre d'affichage, tape `eapol`. Tu peux aussi consulter les paquets correspondants dans le terminal :

```bash
tshark -r wifi-lab-01.cap -Y eapol
```

Les trames **EAPOL** participent à l'établissement de clés lors de la connexion. Leur présence seule ne prouve pas que l'échange est complet, encore moins que le réseau est en WPA2 : WPA3 utilise aussi un échange de clés après SAE. Examine le mode de sécurité du routeur et du téléphone ; dans Wireshark, les informations d'authentification et de sécurité des trames donnent un complément d'analyse. Si tu ne vois rien, vérifie le canal, la portée et le fait que la capture ait commencé **avant** la reconnexion.

Une capture WPA3 peut montrer beaucoup de choses sans fournir un moyen de tester RockYou hors ligne. C'est précisément la différence que nous allons vérifier.

## Étape 6 — Comprendre ce qu’un dictionnaire peut vérifier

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

## Étape 7 — Aller jusqu'au test du mot de passe, dans un labo WPA2 séparé

Pour voir **tout le parcours jusqu'au résultat**, crée un réseau WPA2-Personal sur un routeur de laboratoire que tu contrôles, idéalement hors connexion à Internet, et connecte uniquement ton téléphone de test. Choisis une phrase secrète de test que tu connais. Garde ton réseau habituel en WPA3. Reprends les étapes 2 à 5 pour **ce nouveau BSSID**, en enregistrant une **nouvelle capture**. Si `iw dev` affiche déjà `type monitor` pour l'interface utilisée, n'active pas une deuxième fois le mode moniteur. Dans la commande suivante, remplace **encore** le BSSID d'exemple et le canal `6` par ceux du **nouveau réseau WPA2 de labo** ; ne réutilise pas ceux du réseau WPA3 habituel. Par exemple :

```bash
sudo airodump-ng --bssid AA:BB:CC:DD:EE:FF --channel 6 --write wpa2-labo wlan0
```

Déconnecte et reconnecte ton téléphone ; arrête ensuite la capture. Repère les trames de reconnexion dans `wpa2-labo-01.cap` ; le contrôle positif qui suit dira si la capture est exploitable pour vérifier le secret de test. Pour une première expérience, crée avec `nano candidats-labo.txt` un petit fichier contenant **un candidat par ligne**, dont la phrase secrète que tu viens de choisir pour ce réseau de test. Tu disposes ainsi d'un contrôle positif : si la capture et la liste sont valides, l'outil doit trouver ce secret.

```bash
aircrack-ng -w candidats-labo.txt -b AA:BB:CC:DD:EE:FF wpa2-labo-01.cap
```

`-w` donne le **fichier de candidats** et `-b` sélectionne le BSSID de **ton** réseau WPA2 de labo. Remplace l'adresse d'exemple ; n'utilise pas la capture WPA3 pour ce contrôle. L'outil examine les candidats un à un **sur la capture**, sans soumettre chaque mot au routeur. Un succès établit que la phrase secrète figurait dans la liste et que la capture permettait de la vérifier. Un échec appelle d'abord un diagnostic : mauvais BSSID, échange incomplet, mode WPA3 effectivement négocié, ou mot de passe absent de la liste.

### RockYou, SecLists et les autres listes

Un **dictionnaire** n'est pas une clé universelle. C'est un fichier de propositions. Si le bon mot de passe n'y figure pas *exactement*, augmenter le temps de calcul ne changera pas le résultat. Le choix de la liste est donc une hypothèse sur la manière dont le mot de passe de **ton réseau de test** a été choisi.

| Ressource | Ce qu'elle apporte |
|---|---|
| **RockYou** | Grande liste connue de mots de passe observés ; Kali peut la fournir compressée sous `/usr/share/wordlists/rockyou.txt.gz`. |
| **[SecLists](https://github.com/danielmiessler/SecLists)** | Collection de listes de différentes tailles ; `Passwords/Common-Credentials/10k-most-common.txt` permet un essai court avant une liste immense. |
| **[Probable-Wordlists](https://github.com/berzerk0/Probable-Wordlists)** | Listes de mots de passe ordonnées selon leur fréquence ; choisir une liste WPA adaptée à la longueur voulue. |
| **Liste personnelle de labo** | Quelques candidats choisis pour valider une hypothèse et vérifier que la méthode fonctionne sur **ton réseau d'essai**. |
| **[CeWL](https://github.com/digininja/CeWL)** | Générateur de mots à partir d'un site que tu contrôles ; ce n'est pas une liste de mots de passe déjà trouvés. |

Pour voir les listes déjà présentes sur Kali :

```bash
ls /usr/share/wordlists
ls /usr/share/seclists/Passwords/Common-Credentials
```

SecLists est un paquet distinct ; s'il manque et que tu as assez d'espace et une connexion, Kali le fournit avec `sudo apt install seclists`. Si RockYou est seulement compressé, crée une copie de travail locale (le fichier décompressé est volumineux) :

```bash
gzip -dc /usr/share/wordlists/rockyou.txt.gz > rockyou-labo.txt
```

Dans ton **labo WPA2 seulement**, remplace ensuite la liste courte par une autre, sans changer le principe de l'essai :

```bash
aircrack-ng -w /usr/share/seclists/Passwords/Common-Credentials/10k-most-common.txt -b AA:BB:CC:DD:EE:FF wpa2-labo-01.cap
aircrack-ng -w rockyou-labo.txt -b AA:BB:CC:DD:EE:FF wpa2-labo-01.cap
```

Pour Probable-Wordlists, récupère une liste de taille raisonnable depuis son dépôt officiel lorsque tu as Internet, puis donne **le chemin réel de ce fichier** à `-w`. Une liste personnelle peut être plus pertinente qu'une liste géante si elle correspond à une hypothèse de labo ; ne mets jamais ton vrai mot de passe domestique dans un dépôt GitHub ou dans un chat.

**Si RockYou échoue**, commence par vérifier le contrôle positif avec ta liste de test. Si ce contrôle réussit mais pas RockYou, tu as seulement démontré que **ce candidat n'a pas été trouvé dans cette liste**. Essaie une liste ciblée ou revois ton hypothèse. Si aucun contrôle ne réussit, examine d'abord la capture et le protocole. **En WPA3-Personal uniquement, changer de dictionnaire ne rend pas l'échange SAE testable hors ligne par cette méthode.**

## Étape 8 — Terminer proprement

Arrête d'abord la capture avec `Ctrl+C`, puis désactive le mode moniteur sur l'interface vérifiée avec `iw dev` (ici `wlan0` ; adapte le nom si nécessaire) :

```bash
sudo airmon-ng stop wlan0
iw dev
```

Si tu avais utilisé `airmon-ng check kill`, relance le gestionnaire réseau :

```bash
sudo systemctl restart NetworkManager
```

Vérifie avec `iw dev` que l'interface habituelle affiche de nouveau `type managed` et qu'elle peut se connecter. Si la connexion ne revient pas après le redémarrage de `NetworkManager`, vérifie son état dans les paramètres Wi-Fi de Kali. Les fichiers `wifi-lab-01.*`, `wpa2-labo-01.*` et les listes de test restent dans le dossier courant. Supprime les listes contenant une phrase secrète encore utilisée ou conserve-les dans un espace privé prévu pour le labo ; ne publie pas les captures brutes.

## Lectures ciblées pour refaire l'expérience avec méthode

- **Obligatoire — [Documentation Aircrack-ng : airmon-ng](https://www.aircrack-ng.org/doku.php?id=airmon-ng) et [airodump-ng](https://www.aircrack-ng.org/doku.php?id=airodump-ng)** : identifier le mode de la carte, le canal, les trames capturées et les fichiers produits. Relie chaque option utilisée à une observation réelle.
- **Obligatoire — [Android Open Source Project : WPA3 et Wi-Fi Enhanced Open](https://source.android.com/docs/core/connect/wifi-wpa3-owe)** : retenir pourquoi SAE change la résistance aux essais de dictionnaire hors ligne. Reviens ensuite à ta capture et distingue ce qui est visible de ce qui est vérifiable.
- **Obligatoire — [Wireshark : ouvrir une capture](https://www.wireshark.org/docs/wsug_html_chunked/ChIOOpenSection.html) et [Aircrack-ng : vérifier des candidats](https://www.aircrack-ng.org/doku.php?id=aircrack-ng)** : distinguer le fichier de trames, l'échange et le test du mot de passe dans le cas WPA2.
- **Facultatif — [Cisco : configuration WPA3](https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-14/config-guide/b_wl_17_14_cg/m_wpa3.html) et [Aircrack-ng : aireplay-ng](https://www.aircrack-ng.org/doku.php?id=aireplay-ng)** : approfondir le mode mixte, PMF et le sens d'une trame émise.

L'objectif du labo est atteint lorsque tu peux répondre, à partir de tes propres observations : **quelle interface Kali contrôlait-il ? quel protocole ton téléphone a-t-il négocié ? la capture permet-elle de vérifier un candidat hors ligne ? ton contrôle positif WPA2 réussit-il ?**

*Note éditoriale : article pédagogique rédigé avec assistance IA à partir de documentation technique. Aucune capture ni aucun résultat expérimental personnel n'est revendiqué.*
