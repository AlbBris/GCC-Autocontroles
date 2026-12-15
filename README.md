# GCC Autocontrôles – V2.0 DEV
Branche de développement isolée. La branche main garde la V1.10. Servir ce dossier avec un serveur HTTP local (python -m http.server 8000), puis ouvrir localhost:8000. La base IndexedDB gcc-autocontroles-v2 est distincte de la V1. Restaurer une sauvegarde chantier V1 JSON pour récupérer plans et seuils ; aucune migration destructive.
## Architecture
- index.html : coque multichantier, module seuils historique, plans partagés, sauvegardes.
- v2/engine.js : bibliothèque de modèles, fiches instanciées avec version de modèle, évaluations, validation des données et espaces multichantiers.
- v2/ui.js : tableau de bord, formulaires, repères sur plans, signature dessinée, NC liées, impression.
- v2/quality.css : charte et impression.
- report-pdf.js : export historique des seuils inchangé.
## Bibliothèque locale
Importer le JSON des modèles convertis depuis le classeur fourni (schema gcc-quality-templates-v1). Ne jamais commiter les fichiers internes, plans, signatures ou sauvegardes dans le dépôt public. L'ordre des lignes est conservé et les champs identifiés par ligne, pas par index Excel. Les réponses catégorielles neutres nécessitent une validation ; SO est sans objet ; Non réalisé reste incomplet. Les déclarations de correction/acceptation NC ne sont pas une preuve de conformité technique.
## État
Prototype architecture fonctionnelle. Les nouveaux formulaires s'impriment en PDF via le navigateur, pas encore par le générateur dédié. Import Excel direct, photos, historique horodaté des réponses, comptes et synchronisation, bibliothèque normative et tests navigateur restent à développer. La signature dessinée n'est pas une signature électronique qualifiée. Une sauvegarde de chantier contient les fiches et leur modèle ; la sauvegarde de l'espace V2 contient tous les chantiers et la bibliothèque.

## V2.1 – Modèles intégrés
Les 14 modèles vierges issus du classeur fourni sont disponibles par défaut, sans import JSON. Seules les définitions de champs et leurs choix sont distribués avec le code public ; aucun classeur d'origine, plan, contrôle rempli, signature ni sauvegarde n'est publié. Les modèles personnalisés existants gardent la priorité et les fiches conservent leur copie du modèle. La V1 et son stockage restent inchangés.

## V2.2 – Formulaires directement utilisables
Le choix d’un type GCC affiche immédiatement la fiche complète (sections, champs, choix du classeur). Un brouillon non enregistré est présenté sans créer de relevé fictif ; la première saisie ou le bouton « Créer cette fiche » enregistre une fiche, sans cocher automatiquement les réponses. Les choix sont affichés sous forme de boutons. Les modèles et fiches existants restent inchangés.
