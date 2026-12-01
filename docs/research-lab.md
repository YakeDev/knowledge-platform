# Research Lab

Le laboratoire réutilise le moteur Markdown, les relations de concepts, la recherche et les contrôles éditoriaux. Une publication possède une fiche optionnelle research dans son front matter. Elle apparaît dans le laboratoire et la bibliothèque uniquement si son statut éditorial est published.

## Exemple de structure (pas une expérience réalisée)

```yaml
research:
  kind: experiment
  state: planned
  question: "Question à étudier"
  environment: "Environnement autorisé prévu"
  method: "Protocole envisagé"
  limitations: "Limites anticipées"
  evidence: []
```

Types : experiment, analysis, project, research-note.

États scientifiques : planned (protocole proposé, aucun résultat revendiqué), observed (observations documentées), reproduced (résultat reproduit dans un cadre décrit). Les deux derniers nécessitent des éléments de preuve textuels non vides. La validation structurelle n'atteste ni l'authenticité ni la reproductibilité : une revue humaine doit vérifier les éléments, le cadre légal, l'attribution et les limites. Ne jamais inventer de résultats, ni présenter une simulation comme une expérience personnelle. Les preuves publiées doivent être expurgées de secrets, données personnelles et informations confidentielles.

Aucun travail fictif n'est fourni. Les travaux réels seront ajoutés au fil des apprentissages après autorisation éditoriale.
