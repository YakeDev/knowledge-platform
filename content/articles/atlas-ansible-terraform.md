---
title: "ATLAS — Infrastructure as Code : Ansible et Terraform"
description: "Comprendre infrastructure as code : ansible et terraform et préparer une exploitation fiable."
date: "2026-12-16"
topic: systems-networks
level: Fondamental
tags: [devops, linux, infrastructure, atlas]
status: published
license: CC-BY-NC-SA-4.0
publishedAt: "2026-12-16T21:11:00Z"
aiAssisted: true
sources:
  - https://docs.ansible.com/ansible/latest/getting_started/index.html
---

## Deux responsabilités
Terraform décrit et provisionne des ressources via des fournisseurs et conserve un état. Ansible configure des machines et orchestre des tâches. L'idempotence vise un état stable après répétition, mais dépend des modules et de la conception.
## Laboratoire Ansible
Créer inventory.ini avec un hôte de test autorisé :
```ini
[lab]
atlas-test ansible_host=203.0.113.10 ansible_user=ubuntu
```
Remplacer l'adresse de documentation. Créer playbook.yml :
```yaml
- hosts: lab
  become: true
  tasks:
    - name: Installer tmux
      ansible.builtin.apt:
        name: tmux
        state: present
        update_cache: true
        cache_valid_time: 3600
```
```bash
ansible-playbook -i inventory.ini playbook.yml --check --diff
ansible-playbook -i inventory.ini playbook.yml
```
Le mode check est une simulation partielle, non une garantie. Tester sur une VM avant production.
## Terraform
terraform init initialise les dépendances ; validate vérifie la configuration ; plan présente les changements ; apply les applique. Examiner notamment les destructions proposées. L'état peut contenir des secrets : le protéger et ne pas le committer.
## Exercice corrigé
Quel outil choisir pour installer tmux sur dix VPS existants ? Ansible convient. Quel outil peut déclarer la création de ces VPS via une API compatible ? Terraform.

## Référence

https://docs.ansible.com/ansible/latest/getting_started/index.html

Rédaction assistée par IA. Les exercices non explicitement validés restent à réaliser.
