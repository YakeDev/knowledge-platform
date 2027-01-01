---
title: "ATLAS — Sauvegardes, restauration et reprise après sinistre"
description: "Vérifier les sauvegardes existantes, protéger Coolify et les données de chaque application, puis répéter une restauration sur un environnement isolé."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [devops, linux, infrastructure, atlas, coolify, sauvegarde]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://coolify.io/docs/core/backup-and-recovery/instance-backup
  - https://coolify.io/docs/core/backup-and-recovery/instance-restore
  - https://coolify.io/docs/databases/backups
  - https://coolify.io/docs/databases/restore
  - https://coolify.io/docs/core/persistent-storage/storage-mounts/overview
  - https://coolify.io/docs/core/persistent-storage/storage-mounts/backups
  - https://coolify.io/docs/core/s3-storage/overview
  - https://coolify.io/docs/core/s3-storage/sftp-ftps-webdav
  - https://coolify.io/docs/core/notifications/events
  - https://www.postgresql.org/docs/current/continuous-archiving.html
  - https://docs.docker.com/engine/storage/volumes/
---

Une sauvegarde dont personne ne connaît le contenu ressemble à une clé trouvée après un incendie : elle rassure jusqu'au moment où l'on essaie d'ouvrir la porte. Imaginons un VPS devenu inaccessible. Le tableau de bord Coolify peut être réinstallé, le code peut être redéployé depuis Git, mais les commandes enregistrées dans PostgreSQL et les fichiers téléversés par les utilisateurs ne réapparaîtront pas pour autant.

Ce guide part donc d'une question souvent oubliée : **qu'avons-nous déjà sauvegardé, où est la copie et l'avons-nous réellement restaurée ?** Il s'adresse à une instance Coolify auto-hébergée. Les intitulés d'interface décrivent la documentation actuelle de Coolify ; vérifiez la version de votre installation avant de suivre un écran à la lettre. L'exemple « Atelier » est fictif. Aucune restauration décrite ci-dessous n'est présentée comme une expérience effectivement réalisée sur votre serveur.

## 1. Définir ce que l'on cherche à sauver

Un « projet » Coolify est un regroupement de ressources, pas un objet unique que l'on peut exporter en un clic. Pour reconstituer un service, il faut plusieurs pièces complémentaires :

| Pièce | Exemple | Copie à prévoir |
| --- | --- | --- |
| Plan de contrôle | Projets, environnements, ressources, réglages et identifiants enregistrés dans Coolify | Sauvegarde de l'instance Coolify **et** conservation séparée de sa clé `APP_KEY` |
| Données de la base | Comptes, commandes et autres enregistrements PostgreSQL | Sauvegarde cohérente propre au moteur de base de données |
| Fichiers persistants | Images téléversées, documents ou répertoire de données de l'application | Archive des volumes ou répertoires concernés |
| Dépendances de reprise | Code source, version d'image, DNS, accès au stockage distant et clés SSH | Dépôt Git, documentation et secrets conservés dans des lieux adaptés |

La [sauvegarde de l'instance Coolify](https://coolify.io/docs/core/backup-and-recovery/instance-backup) restaure la configuration de Coolify, **pas** le contenu des bases, services ou volumes applicatifs. Un volume Docker persistant survit à la recréation normale de son conteneur, mais reste sur le serveur : il n'est pas une sauvegarde contre la perte du disque ou du VPS. Une image d'application reconstruite depuis Git ne recrée pas les données qui y ont été saisies.

Avant de configurer quoi que ce soit, dessinez mentalement la chaîne : **code et configuration → application → base et fichiers → sauvegardes indépendantes → restauration vérifiée**. Une pièce manquante peut rendre les autres inutilisables.

## 2. Comprendre les principaux types de sauvegardes

Les mots « sauvegarde » et « snapshot » désignent des mécanismes différents. Leur intérêt dépend de la panne envisagée.

| Mécanisme | Comment il fonctionne | Usage et limite |
| --- | --- | --- |
| Sauvegarde logique | Le moteur exporte les objets et données de la base, par exemple avec `pg_dump` pour PostgreSQL. | Pratique pour restaurer une base dans une instance compatible. Ne capture pas automatiquement les fichiers de l'application ni, selon le périmètre choisi, tous les rôles et objets globaux. |
| Archive de fichiers | Une copie des fichiers d'un volume ou répertoire est assemblée, souvent dans une archive `.tar.gz`. | Adaptée aux téléversements. Si les fichiers changent pendant la copie, l'archive peut être incohérente ; ce n'est pas la bonne unique méthode pour une base active. |
| Snapshot du VPS ou du disque | Le fournisseur fige l'état d'une machine ou d'un volume à un instant. | Retour en arrière parfois rapide, mais la cohérence d'une base active et l'indépendance face à la perte du compte fournisseur doivent être examinées. |
| Sauvegarde complète, différentielle, incrémentale | Une complète prend le périmètre entier ; une différentielle prend les changements depuis la dernière complète ; une incrémentale depuis la dernière sauvegarde de la chaîne. | Les chaînes économisent éventuellement de l'espace, mais exigent de conserver les éléments nécessaires à la restauration. Ne supposez pas que les tâches intégrées de Coolify produisent des incrémentales. |
| Base physique et journalisation continue | Une sauvegarde de base PostgreSQL associée à des journaux WAL archivés peut ramener la base à un instant choisi (*point-in-time recovery*, PITR). | Solution plus exigeante lorsque la perte tolérée est très faible. Les exports `pg_dump` planifiés par Coolify ne constituent pas, à eux seuls, un dispositif PITR. |

Ces mécanismes peuvent se compléter. Une copie locale accélère parfois une restauration simple ; une copie hors du VPS protège du sinistre qui détruit le serveur. La réplication, elle, peut recopier aussitôt une suppression accidentelle : elle ne remplace pas une sauvegarde historique. Pour comprendre le PITR et ses prérequis, lire la [documentation PostgreSQL sur l'archivage continu](https://www.postgresql.org/docs/current/continuous-archiving.html).

### RPO, RTO et fréquence : donner un sens au calendrier

Le **RPO** est la quantité maximale de données que l'on accepte de perdre, exprimée en temps. Le **RTO** est le temps cible pour rétablir le service. Si la dernière copie exploitable date de 02 h et que le VPS tombe à 23 h, jusqu'à 21 heures de changements peuvent manquer, même si le calendrier affichait « quotidien ». Si la tâche de 02 h avait échoué, la perte possible serait encore plus grande.

Pour une petite application, une copie quotidienne peut être un point de départ. Pour une caisse ou un service transactionnel, demandez-vous d'abord si perdre les opérations d'une journée serait acceptable. Une fréquence plus élevée réduit la fenêtre théorique de perte, mais consomme du stockage, du réseau et des ressources. Le RTO comprend la disponibilité d'une machine de remplacement, le téléchargement des copies, les restaurations, les vérifications et éventuellement le DNS. **Mesurez ces durées lors d'un essai** : une intention n'est pas un résultat.

## 3. Vérifier l'existant avant de créer de nouvelles tâches

Ouvrez Coolify et notez la version affichée. Parcourez ensuite **chaque projet, chaque environnement, chaque application, chaque service et chaque base**. Une base incluse dans un Service peut avoir ses sauvegardes dans la page du Service ; ne la déduisez pas de la seule liste des bases autonomes.

1. **Instance Coolify** : ouvrez **Settings → Backup**. Existe-t-il une configuration ? La planification est-elle activée ? Quelle est la fréquence et quel fuseau horaire est indiqué ? Dans **Executions**, notez l'heure de la dernière exécution réussie, sa taille, son emplacement et la disponibilité réelle de la copie distante. Si l'écran annonce des sauvegardes désactivées, [la documentation Coolify](https://coolify.io/docs/core/backup-and-recovery/instance-backup) recommande d'abord de valider la connexion au serveur hébergeant l'instance.
2. **Chaque base compatible** : ouvrez la ressource puis **Backups**. Vérifiez les calendriers dans **Schedules**, leur état activé, le périmètre (« toutes les bases » ou bases sélectionnées), puis **Executions** : nom de la base, date, statut, taille supérieure à zéro et résultat de l'envoi distant. Pour une base intégrée à un Service, passez par **Service → Backups**.
3. **Chaque application qui écrit des fichiers** : ouvrez **Configuration → Persistent Storage** pour identifier les volumes et répertoires montés. Consultez ensuite **Backups → Storage backups** : existe-t-il un calendrier pour chaque montage qui contient des données irremplaçables ? Regardez ses exécutions et ses destinations.
4. **Copies hors Coolify** : inventoriéz séparément les snapshots fournisseur, scripts, tâches cron ou timers `systemd`, ainsi que tout transfert par `rclone`. La présence d'un outil ne dit rien sur les fichiers réellement inclus ni sur la réussite du dernier transfert.

Sur le VPS Ubuntu, ces commandes de **lecture seule** peuvent compléter l'interface lorsque vous avez déjà un accès SSH autorisé :

```bash
df -h
sudo systemctl list-timers --all
sudo find /data/coolify/backups -type f -printf '%TY-%Tm-%Td %TH:%TM %10s %p\n' | sort
```

Le dernier chemin peut ne pas exister sur une installation qui n'a jamais produit de sauvegarde locale. Une liste de fichiers ne prouve ni leur bon contenu, ni leur présence hors du serveur. Si un timer personnalisé apparaît, examinez son unité et ses journaux, par exemple `systemctl status NOM.timer` puis `journalctl -u NOM.service --since '7 days ago' --no-pager`, en remplaçant `NOM` par l'unité réellement trouvée. Les journaux et chemins de sauvegarde peuvent contenir des informations sensibles : ne les publiez pas.

Tenez un registre simple. Les lignes suivantes illustrent **la forme du contrôle, pas l'état d'un serveur réel** :

| Élément | Dernière copie locale réussie | Copie hors VPS vérifiée | Dernier essai de restauration | État |
| --- | --- | --- | --- | --- |
| Coolify et `APP_KEY` | À renseigner | À renseigner séparément | À renseigner | À contrôler |
| PostgreSQL de « Atelier » | À renseigner | À renseigner | À renseigner | À contrôler |
| Volume des fichiers téléversés | À renseigner | À renseigner | À renseigner | À contrôler |

Trois niveaux de preuve se succèdent : **tâche activée**, **exécution réussie avec copie externe accessible**, puis **restauration de cette copie dans un environnement de test**. Ne cochez pas le troisième niveau après un simple bouton « Success ».

## 4. Choisir un stockage indépendant du VPS

Coolify écrit d'abord ses sauvegardes sur le serveur concerné. Pour survivre à sa disparition, configurez une destination située ailleurs. Le stockage S3 compatible convient à la sauvegarde de l'instance ainsi qu'aux sauvegardes de bases et de montages. Les destinations SFTP, FTPS et WebDAV sont également documentées pour les **bases et les montages** ; ne présumez pas qu'elles sont disponibles dans l'écran de sauvegarde de l'instance. Le choix dépend de votre infrastructure et de la sécurité offerte par le fournisseur. Le nom « S3 storages » apparaît aussi dans certains écrans lorsque la destination est SFTP, FTPS ou WebDAV.

Pour une destination S3 compatible :

1. Créez chez le fournisseur un **bucket privé**, distinct du disque du VPS. Prévoyez une capacité et une politique de conservation adaptées ; protégez le compte fournisseur avec une authentification forte.
2. Créez des identifiants limités à ce stockage et aux opérations nécessaires : vérification, écriture, lecture, et suppression si Coolify doit appliquer la rétention distante. Conservez-les dans un gestionnaire de secrets. Vérifiez les options de chiffrement au repos et de contrôle d'accès proposées par le fournisseur.
3. Dans Coolify, ouvrez **Storage → New storage**, gardez le type **S3**, puis saisissez le nom, le bucket, la région, l'identifiant et le secret. Séparez bien protocole, hôte et éventuel chemin de l'endpoint ; le nom du bucket reste dans son propre champ.
4. Cliquez **Validate Connection & Continue**. Cette validation teste la connexion, **pas** la restauration d'une application. Gardez la vérification TLS activée avec un certificat fiable.
5. Dans chaque calendrier de sauvegarde à externaliser, sélectionnez cette destination sous **S3 storage**, activez **Enable S3** et enregistrez. Une destination créée sans être sélectionnée dans les calendriers ne protège encore aucune ressource.

La [configuration S3 dans Coolify](https://coolify.io/docs/core/s3-storage/overview) décrit ces champs. Une [destination SFTP, FTPS ou WebDAV](https://coolify.io/docs/core/s3-storage/sftp-ftps-webdav) constitue une autre option ; pour SFTP, vérifiez aussi la clé d'hôte et réalisez un véritable essai d'envoi et de récupération. Si vous utilisez déjà `rclone` vers un espace de fichiers comme Google Drive, traitez-le comme **une automatisation distincte** : il faut vérifier précisément quels répertoires ou exports sont copiés, la protection des fichiers, les journaux du transfert et la capacité à les récupérer. N'assimilez pas un transfert `rclone` existant à une destination Coolify configurée.

La règle pratique est de conserver au moins une copie exploitable hors du VPS et de protéger la clé permettant de la déchiffrer. Une rotation illustrative pour une petite installation pourrait être **7 copies locales et 30 copies distantes**, si l'espace, le coût et le RPO le permettent. Dans Coolify, les limites par nombre, âge et taille sont indépendantes ; `0` signifie généralement « sans limite » dans ces réglages. Vérifiez la rétention de chaque calendrier, afin qu'un disque plein ou un nettoyage trop agressif ne supprime pas votre seule copie utile.

## 5. Configurer la sauvegarde automatique de Coolify

Cette première couche sert à retrouver la configuration du panneau, ses projets et ses ressources. **Elle n'inclut pas les données applicatives.**

1. Dans une instance auto-hébergée, ouvrez **Settings → Backup**. Si aucune configuration n'existe, choisissez **Configure backup**. Coolify crée alors une planification quotidienne ; si elle existe déjà, contrôlez-la au lieu de la recréer.
2. Dans **Backup schedule**, assurez-vous que **Enable backup** est actif. Regardez la **Frequency** et le fuseau horaire affiché. Par exemple, `0 1 * * *` signifie 01 h chaque jour **dans le fuseau affiché**, pas nécessairement à l'heure de votre téléphone. Adaptez la fréquence à vos besoins.
3. Dans **Retention**, fixez des limites locales explicites. Sous **S3 storage**, sélectionnez la destination validée, activez **Enable S3**, puis définissez une rétention distante. Vous pouvez garder une copie locale ou la supprimer après le succès de **tous** les envois sélectionnés ; garder une copie locale facilite souvent les petites restaurations.
4. Vérifiez **Backup before update** : lorsque cette option est active et que la sauvegarde planifiée est configurée et activée, Coolify sauvegarde sa base avant certaines mises à jour lancées par son interface ou son système de mise à jour. Elle ne remplace pas le calendrier ordinaire.
5. Lancez **Back up now**. Dans **Executions**, attendez **Success** ; contrôlez la taille, l'emplacement et la disponibilité de la copie distante. Téléchargez ou récupérez une copie pour vérifier que l'accès fonctionne réellement.
6. **Conservez séparément `APP_KEY`** depuis `/data/coolify/source/.env` dans un gestionnaire de mots de passe hors du VPS. Ne l'affichez pas dans une capture, un ticket, un dépôt Git ou un article. Pour une reprise sur une autre machine, prévoyez également une copie protégée des clés sous `/data/coolify/ssh/keys/` et des autorisations SSH nécessaires. Le fichier `.dmp` distant ne transporte pas cette clé de chiffrement.

Le chemin effectif des copies locales est indiqué dans l'exécution ; évitez de deviner un nom de sous-répertoire. Consultez [Back up Coolify](https://coolify.io/docs/core/backup-and-recovery/instance-backup) et [Restore Coolify](https://coolify.io/docs/core/backup-and-recovery/instance-restore) pour les exigences de la version installée.

## 6. Configurer chaque sauvegarde de base de données

Prenons la base PostgreSQL fictive « Atelier ». Le même raisonnement s'applique aux moteurs pris en charge par Coolify : PostgreSQL, MySQL, MariaDB, MongoDB, ClickHouse et SQLite, avec des formats et possibilités de restauration différents.

1. Ouvrez **le projet → l'environnement → la base PostgreSQL → Backups**. Si la base est un composant d'un Service, ouvrez **le Service → Backups** et sélectionnez le composant concerné.
2. Sous **Database backups**, choisissez **+ Add**, puis une fréquence. Par exemple `0 2 * * *` lance un export quotidien vers 02 h dans le fuseau indiqué par l'interface. Si un calendrier existe déjà, vérifiez-le au lieu d'en créer un second par inadvertance.
3. Ouvrez le calendrier. Dans **General**, contrôlez **Enable backup**, le délai maximal et surtout **Database selection** : une sélection limitée à une base ne sauvegarde pas automatiquement les autres bases du même serveur. Pour PostgreSQL, Coolify utilise un `pg_dump` au format personnalisé pour les bases sélectionnées et `pg_dumpall` pour le choix « toutes les bases » ; le format à restaurer change donc avec le périmètre.
4. Réglez **Retention** pour les copies locales et distantes. Dans **S3 storage**, choisissez la destination indépendante, activez **Enable S3**, puis enregistrez. Une archive conservée seulement sous `/data/coolify/backups` disparaîtra avec le VPS.
5. Cliquez **Back up now** pendant que la base est démarrée. Ouvrez l'exécution et vérifiez le statut **Success**, le **nom des bases attendues**, la taille non nulle, le chemin et le résultat de l'envoi pour **chaque destination**.

Une base arrêtée au moment prévu peut être ignorée. Une sauvegarde locale réussie peut afficher **S3 warning** si la copie distante a échoué ; elle ne satisfait alors pas l'objectif « survivre à la perte du VPS ». Pour un composant PostgreSQL d'un Service, Coolify lit les variables effectives du conteneur (`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, entre autres). Si l'export échoue, vérifiez les noms et correspondances dans le Compose du Service sans exposer leurs valeurs. Voir [la procédure des sauvegardes de bases Coolify](https://coolify.io/docs/databases/backups).

**Cas particuliers** : Redis, Dragonfly et KeyDB n'utilisent pas cette planification de sauvegardes de bases ; il faut une stratégie adaptée au moteur et un essai de restauration. ClickHouse peut produire une sauvegarde planifiée, mais ne se restaure pas depuis le bouton d'import du tableau de bord. Pour SQLite, identifiez le fichier de base réellement utilisé et son montage. Les applications utilisant un fournisseur de base externe relèvent également de la politique de sauvegarde de ce fournisseur.

## 7. Protéger les fichiers des applications

Une application peut stocker ses fichiers téléversés dans `/app/uploads`. Si ce chemin n'est pas monté sur un stockage persistant, un redéploiement peut déjà les faire disparaître. Commencez par **Configuration → Persistent Storage** et repérez le montage correspondant au chemin où l'application écrit réellement. Pour un Service Compose, le fichier Compose définit les montages.

1. Dans la page de l'application, ouvrez **Backups → Storage backups → Add**. Pour un Service, utilisez **Backups → Add backup → Storage backup**.
2. Choisissez **Backup target** : un volume ou répertoire éligible. Coolify prend en charge les Volume Mounts et Directory Mounts pour cette fonction. Les **File Mounts** et **Host File Mounts** ne passent pas par cette sauvegarde de stockage ; protégez leur source par une procédure adaptée.
3. Choisissez la fréquence et ouvrez le calendrier créé. Dans **Archive behavior**, sélectionnez **Keep containers running** si l'application tolère une archive prise pendant les écritures, ou **Stop containers during archive** si la cohérence des fichiers demande un arrêt. La seconde option interrompt temporairement l'application : prévoyez une fenêtre compatible avec l'activité.
4. Configurez la destination hors VPS et la rétention, puis cliquez **Back up now**. Examinez **Executions** : archive `.tar.gz` créée, taille non nulle, statut **Success**, copie externe disponible.

Pour les données d'une base, préférez la sauvegarde propre au moteur plutôt que la seule archive de son volume : des fichiers copiés pendant des écritures peuvent être incohérents. Les [montages persistants](https://coolify.io/docs/core/persistent-storage/storage-mounts/overview) et leurs [sauvegardes](https://coolify.io/docs/core/persistent-storage/storage-mounts/backups) sont décrits séparément par Coolify. **Le tableau de bord ne propose pas de bouton de restauration pour ces archives de stockage** : il faut tester une extraction et une remise en place dans un environnement isolé.

## 8. Prouver que les copies sont récupérables

Lancez une première sauvegarde manuelle après chaque configuration, puis laissez passer au moins une échéance automatique. Le lendemain, contrôlez que l'exécution **planifiée** a bien eu lieu. Dans **Notifications**, activez pour votre équipe l'événement **Backup failure** sur un canal que vous consultez réellement, puis testez le canal. Les alertes n'exonèrent pas d'un contrôle périodique des exécutions et de l'espace disque (`df -h`).

Une revue simple répond à cinq questions :

1. La dernière exécution automatique est-elle suffisamment récente pour le RPO choisi ?
2. A-t-elle terminé avec succès pour **chaque** base et **chaque** volume attendus ?
3. La copie distante existe-t-elle et peut-on y accéder sans dépendre du VPS d'origine ?
4. Peut-on obtenir les clés, accès et informations de version nécessaires à la restauration ?
5. À quelle date a-t-on réellement restauré **cette catégorie de copie** et combien de temps cela a-t-il pris ?

Une somme de contrôle comme `sha256sum` peut détecter une altération entre deux copies du même fichier ; elle ne démontre ni que l'export représente la bonne base, ni que l'application fonctionnera après restauration. La preuve décisive est un test fonctionnel.

## 9. Répéter une restauration sans toucher à la production

Choisissez un environnement isolé, sans domaine public de production. Les sauvegardes peuvent contenir des données personnelles et des secrets : limitez l'accès au laboratoire, puis effacez ses copies selon votre politique. Notez l'heure de départ, les étapes et l'heure du premier fonctionnement validé ; vous obtiendrez un **RTO observé**.

### Test A — Une base PostgreSQL récupérée depuis le stockage distant

1. Créez dans Coolify une **nouvelle base de test vide**, avec un nom inédit et une version PostgreSQL compatible. Vérifiez deux fois que vous êtes sur **la base de test** : un import dans une base existante peut écraser des données.
2. Depuis **la base de test → Backups → Import backup**, choisissez **Storage** pour lire la copie distante, ou **File** pour fournir le fichier téléchargé. Sélectionnez la sauvegarde voulue et cliquez sur **Check file**.
3. Relisez le nom de la cible, le format détecté, le périmètre (une base ou toutes les bases) et **Show import command**. Laissez désactivées les options de remplacement ou de réimportation des propriétaires si le laboratoire n'en a pas besoin. Si la copie contient toutes les bases, examinez explicitement l'effet de ce périmètre sur la cible avant de confirmer.
4. Lancez l'import, attendez la fin dans **Database Restore Output** et vérifiez que le moteur est sain. Connectez une application de test ou un client SQL : contrôlez une table attendue et quelques enregistrements représentatifs antérieurs à la sauvegarde. Vérifiez aussi que les modifications postérieures à cette sauvegarde n'y figurent pas.
5. Notez la date de la copie effectivement restaurée, le temps écoulé, les anomalies et le résultat. Supprimez ensuite la ressource de test conformément à la politique de traitement des données.

Cette procédure suit [Restore a database](https://coolify.io/docs/databases/restore). Pour MySQL, MariaDB, MongoDB et SQLite, l'écran et les options diffèrent ; répétez le même principe avec un moteur compatible. Une réussite de `pg_restore --list` ou la présence de tables seule ne valide pas les fonctions métier de l'application.

### Test B — Des fichiers récupérés depuis une archive de volume

1. Téléchargez **la copie distante** d'un montage éligible, puis transférez-la sur une machine de test. Coolify ne restaure pas ces archives depuis son tableau de bord.
2. Inspectez l'archive et son arborescence avant extraction. Sur le laboratoire Linux, en remplaçant le nom d'exemple par le fichier réel :

```bash
tar -tzf uploads.tar.gz | head -40
mkdir -p ./restauration-uploads
tar -xzf uploads.tar.gz -C ./restauration-uploads
```

3. Vérifiez que les fichiers attendus sont présents et lisibles. Repérez leur chemin **dans** l'archive : ne présumez pas qu'elle se décompresse directement à la racine d'un volume Docker.
4. Préparez un **nouveau** volume ou répertoire de laboratoire, copiez-y les fichiers au bon niveau, puis montez-le dans **une application de test** au chemin attendu par celle-ci. Contrôlez les droits et l'affichage réel d'au moins un fichier. La [documentation Docker](https://docs.docker.com/engine/storage/volumes/) décrit les principes de restauration d'un volume.

Pour un ensemble cohérent « base + téléversements », rapprochez les horaires des deux copies : une base restaurée à 02 h et des fichiers restaurés à 14 h peuvent référencer des pièces absentes ou orphelines. Certaines applications exigent un mode de maintenance ou une procédure spécifique pour aligner les deux.

### Test C — L'instance Coolify sur une machine de remplacement

Cet exercice valide le plan de contrôle, **pas** encore les données des applications. Utilisez une machine isolée, sans basculer les domaines publics.

1. Depuis le stockage externe, récupérez un fichier de sauvegarde Coolify `.dmp` et vérifiez qu'il n'est pas vide. Retrouvez la **même** `APP_KEY`, la version Coolify utilisée lors de la copie et les clés SSH conservées séparément.
2. Préparez un serveur de test compatible avec les prérequis Coolify et installez la version appropriée. Prenez connaissance de la [procédure officielle de restauration de l'instance](https://coolify.io/docs/core/backup-and-recovery/instance-restore) correspondant à la version. Assurez-vous de pouvoir ouvrir la console du fournisseur si SSH échoue.
3. Placez le `.dmp` sur cette machine et vérifiez que le conteneur `coolify-db` y fonctionne. **Les commandes ci-dessous sont destinées exclusivement à la machine de laboratoire** ; confirmez son nom d'hôte et le chemin du fichier avant de les lancer :

```bash
hostname
docker ps --filter name=coolify-db --format '{{.Names}}  {{.Status}}'
export BACKUP_PATH=/data/backups/coolify-db-backup.dmp
test -s "$BACKUP_PATH" && ls -lh "$BACKUP_PATH"
```

4. Arrêtez **le plan de contrôle Coolify de ce laboratoire**, tout en laissant `coolify-db` disponible. Sur certaines versions anciennes, la procédure officielle demande aussi d'arrêter `coolify-realtime` :

```bash
docker stop coolify coolify-redis
```

5. Sur le serveur de remplacement, remettez uniquement la valeur `APP_KEY` d'origine dans `/data/coolify/source/.env`, à l'aide d'un éditeur et sans la copier dans l'historique du shell. **Ne remplacez pas tout le fichier `.env` de la nouvelle installation** : son `DB_PASSWORD` et d'autres valeurs doivent correspondre aux conteneurs de cette installation. Restaurez les clés SSH nécessaires par la procédure officielle.
6. Sur la base `coolify-db` **de la machine de laboratoire uniquement**, la documentation Coolify emploie la commande suivante. `--clean` supprime les objets existants de la base cible : elle serait destructive sur une instance en service. `--exit-on-error` empêche de considérer un import interrompu comme une réussite.

```bash
docker exec -i coolify-db pg_restore \
  --clean --if-exists --exit-on-error \
  --no-acl --no-owner \
  --username=coolify --dbname=coolify \
  < "$BACKUP_PATH"
```

7. Redémarrez Coolify selon la [procédure officielle](https://coolify.io/docs/core/backup-and-recovery/instance-restore), qui passe par son installateur et peut demander la version précédemment utilisée. Vérifiez l'ouverture du tableau de bord, l'absence d'erreur de déchiffrement, la présence des projets et ressources, et la validation des connexions **propres au laboratoire**. Avant de restaurer la configuration, isolez les accès du laboratoire aux serveurs et bases de production ; une instance restaurée contient leurs paramètres et identifiants. N'activez pas ses tâches, webhooks ou déploiements vers la production pendant l'essai.

Si ce test échoue faute de clé ou de version, la présence du fichier `.dmp` ne suffit pas. Consignez exactement ce qui manque et corrigez la chaîne de sauvegarde avant le prochain sinistre.

## 10. Quand le VPS est réellement perdu : ordre de reprise

Une panne du tableau de bord et une perte complète du serveur ne demandent pas les mêmes gestes. Si les applications continuent de fonctionner et que seule l'interface Coolify est indisponible, diagnostiquez d'abord l'interface. Si le disque et les volumes ont disparu, partez des **copies externes vérifiées** :

1. **Établir le périmètre et protéger les preuves** : constater la panne chez le fournisseur, choisir la dernière copie distante utilisable pour chaque élément, préserver les journaux disponibles et éviter de redémarrer ou de supprimer à l'aveugle. Noter l'heure de la dernière sauvegarde réussie : elle fixe la perte potentielle de données.
2. **Préparer l'hôte de remplacement** : accès SSH, espace disque, Docker, version Coolify compatible, accès au stockage externe et aux secrets. Ne dirigez pas encore le trafic public vers un service vide.
3. **Rétablir le plan de contrôle** : fichier `.dmp` de Coolify, `APP_KEY` correspondante, clés SSH et procédure officielle de restauration. Vérifier que les projets et destinations apparaissent et que les connexions nécessaires fonctionnent.
4. **Rétablir les données applicatives** : pour chaque service, restaurer une copie compatible de la base, puis ses fichiers persistants en respectant leurs chemins et permissions. Les moteurs non pris en charge par l'import Coolify exigent leur procédure propre. Le code peut alors être redéployé depuis sa source connue et à une version compatible avec le schéma restauré.
5. **Vérifier avant l'ouverture** : connexion, lecture d'enregistrements attendus, présence des fichiers, opérations métier représentatives, journaux, santé du proxy, DNS et HTTPS. Réactiver les écritures et le trafic seulement après ces contrôles ; documenter les éventuelles données perdues depuis la dernière copie.
6. **Repartir avec des sauvegardes** : contrôler que les calendriers, leurs destinations externes et les notifications fonctionnent sur le nouvel hôte ; lancer une nouvelle sauvegarde et vérifier son résultat. Mesurer le RPO et le RTO observés, puis corriger le plan.

Ce déroulé n'est pas une promesse de restauration automatique de « tous les projets ». Une application sans base ni fichier persistant peut être redéployée rapidement ; un service dont les données vivaient uniquement sur l'ancien conteneur ne peut pas les reconstituer à partir d'un article. Lorsque les enjeux augmentent, exercez d'abord le plan sur un seul projet représentatif, puis répétez le scénario complet avec toutes ses dépendances.

## Un premier programme de contrôle tenable

La première journée sert à **inventorier et vérifier**. La suivante sert à activer ou corriger les sauvegardes manquantes et leur copie hors VPS. Après une exécution automatique, examinez les résultats. Enfin, réservez une séance à la restauration d'une base et d'un jeu de fichiers dans un laboratoire. Répétez ensuite des contrôles réguliers et un exercice complet à une cadence compatible avec vos risques ; la fréquence d'essai est un choix opérationnel, pas une garantie fournie par Coolify.

La question finale n'est jamais « ai-je coché Backup ? », mais **« si ce serveur disparaît maintenant, quelle copie puis-je récupérer ailleurs, et combien de temps me faut-il pour remettre une application utile en service ? »**

## Références et portée

- Coolify : [sauvegarder](https://coolify.io/docs/core/backup-and-recovery/instance-backup) et [restaurer l'instance](https://coolify.io/docs/core/backup-and-recovery/instance-restore), [sauvegarder](https://coolify.io/docs/databases/backups) et [restaurer les bases](https://coolify.io/docs/databases/restore), [stockage persistant](https://coolify.io/docs/core/persistent-storage/storage-mounts/overview) et [archives des montages](https://coolify.io/docs/core/persistent-storage/storage-mounts/backups).
- Coolify : [destinations S3](https://coolify.io/docs/core/s3-storage/overview), [SFTP/FTPS/WebDAV](https://coolify.io/docs/core/s3-storage/sftp-ftps-webdav) et [événements de notification](https://coolify.io/docs/core/notifications/events).
- PostgreSQL : [archivage continu et restauration à un instant donné](https://www.postgresql.org/docs/current/continuous-archiving.html). Docker : [volumes et principes de restauration](https://docs.docker.com/engine/storage/volumes/).

Rédaction assistée par IA. Les procédures sont fondées sur la documentation officielle consultée lors de cette révision ; les exemples, horaires, politiques de conservation et résultats à remplir sont illustratifs. Aucun test de restauration sur une installation réelle n'est affirmé ici.
