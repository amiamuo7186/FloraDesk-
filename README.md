# FloraDesk

### Smart Plant & Garden Management Dashboard

FloraDesk est une application web conçue pour faciliter la gestion et le suivi d'un stock de plantes. Elle permet de gérer les informations des plantes, de suivre les quantités disponibles, de consulter les statistiques du stock et d'obtenir des informations météorologiques selon la ville sélectionnée.

L'objectif est de proposer une interface simple, intuitive et pratique pour centraliser la gestion des plantes et faciliter leur entretien.

---

##  Fonctionnalités principales

### 1.  Tableau de bord

Un tableau de bord permet de visualiser rapidement les informations importantes :

- **Total des plantes :** nombre de plantes enregistrées.
- **Quantité en stock :** quantité totale des plantes disponibles.
- **Valeur du stock :** valeur financière totale calculée à partir du prix et de la quantité de chaque plante.

### 2.  Gestion des plantes (CRUD)

FloraDesk permet de gérer les plantes à travers plusieurs opérations :

- **Create :** ajouter une nouvelle plante.
- **Read :** afficher les plantes sous forme de cartes.
- **Update :** modifier les informations d'une plante.
- **Delete :** supprimer une plante avec une confirmation.

Chaque plante contient plusieurs informations :
- Nom de la plante.
- Catégorie.
- Prix.
- Quantité disponible.
- Image.
- Exposition.

### 3.  Recherche, filtrage et tri

L'application propose plusieurs outils pour retrouver facilement une plante :

- Recherche dynamique par nom ou nom scientifique.
- Filtrage par catégorie.
- Tri alphabétique (A-Z et Z-A).
- Tri par prix croissant ou décroissant.
- Tri par quantité croissante ou décroissante.

### 4.  Météo

FloraDesk intègre une fonctionnalité météorologique grâce à l'API Open-Meteo.

L'utilisateur peut :
- Sélectionner une ville.
- Consulter la température actuelle.
- Consulter la vitesse du vent.
- Consulter les précipitations.
- Consulter l'humidité relative.
- Recevoir des conseils d'entretien adaptés aux conditions météorologiques.

L'application comprend également un indicateur de chargement, une gestion des erreurs et une possibilité de réessayer la récupération des données.

### 5.  LocalStorage

L'application utilise le LocalStorage du navigateur pour conserver certaines informations :

- Les plantes ajoutées.
- Les modifications effectuées.
- Les suppressions.
- La dernière ville sélectionnée.
- Les derniers conseils météorologiques.

Les données des plantes sont ainsi conservées après le rechargement de la page sur le même navigateur.

### 6. Exportation CSV

Une fonctionnalité permet d'exporter les informations des plantes dans un fichier CSV afin de faciliter leur consultation et leur utilisation dans un tableur.

### 7.  Validation des formulaires

Des expressions régulières (Regex) sont utilisées pour contrôler les données saisies :

- Validation du nom.
- Validation du prix.
- Validation de la quantité.
- Validation de l'URL de l'image.

Des messages d'erreur permettent d'indiquer les champs à corriger.

---

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| Tailwind CSS | Mise en forme et design responsive |
| JavaScript ES6+ | Logique et interactions |
| Axios | Communication avec l'API météo |
| Open-Meteo API | Récupération des données météorologiques |
| SweetAlert2 | Notifications et confirmations |
| LocalStorage | Persistance des données locales |
| Blob API | Génération du fichier CSV |

---

##  Structure du projet

```text
FloraDesk/
│
├── index.html
│
├── api.js
│
├── data.js
│
├── ui.js
│
└── main/
    ├── plante.js
    └── meteo.js
```

### Description des fichiers

**index.html**
- Contient la structure HTML de l'application.
- Définit les différentes sections : Dashboard, Plantes et Météo.
- Intègre Tailwind CSS, Axios et SweetAlert2.

**data.js**
- Contient les données initiales des plantes.
- Contient la liste des villes et leurs coordonnées géographiques.

**ui.js**
- Contient les fonctions d'affichage des plantes.
- Gère les validations avec Regex.
- Contient les fonctions de filtrage, de tri et de calcul des statistiques.

**api.js**
- Centralise la communication avec l'API Open-Meteo.
- Contient la fonction de récupération des données météorologiques.

**main/plante.js**
- Gère les opérations CRUD.
- Gère les événements des formulaires.
- Gère la recherche, le filtrage et le tri.
- Gère le LocalStorage et l'exportation CSV.

**main/meteo.js**
- Gère la sélection des villes.
- Récupère et affiche les informations météorologiques.
- Gère le chargement, les erreurs et les conseils d'entretien.

---

##  Installation et lancement

### 1. Cloner le repository

```bash
git clone https://github.com/amiamuo7186/FloraDesk-.git
```

### 2. Accéder au projet

```bash
cd FloraDesk-
```

### 3. Ouvrir le projet

Ouvrir le dossier dans Visual Studio Code.

### 4. Lancer l'application

Utiliser l'extension **Live Server** de Visual Studio Code et ouvrir le fichier `index.html`.

> Important : le projet utilise des modules JavaScript ES6. Il est donc recommandé de lancer l'application avec un serveur local plutôt que d'ouvrir directement le fichier HTML dans le navigateur.

Aucune installation de dépendances avec npm n'est nécessaire dans la configuration actuelle, car les bibliothèques sont chargées depuis des CDN.

---

##  API utilisée

**Open-Meteo API**

FloraDesk utilise l'API Open-Meteo pour récupérer les données météorologiques actuelles à partir de la latitude et de la longitude de la ville sélectionnée.

Documentation : https://open-meteo.com/

---

##  Objectifs pédagogiques

Ce projet permet de mettre en pratique plusieurs concepts du développement web :

- Manipulation du DOM.
- Gestion des événements JavaScript.
- Utilisation des modules ES6 (import/export).
- Programmation asynchrone avec Async/Await.
- Communication avec une API externe.
- Manipulation des tableaux et des objets.
- Utilisation des méthodes `filter()`, `find()`, `sort()` et `forEach()`.
- Validation des formulaires avec Regex.
- Gestion des données avec LocalStorage.
- Exportation de données avec Blob.

---

##  Améliorations futures

Quelques fonctionnalités peuvent être ajoutées dans les prochaines versions :

- Ajouter une base de données pour centraliser les données.
- Ajouter un système d'authentification.
- Améliorer la gestion des stocks.
- Ajouter des notifications pour les stocks faibles.
- Ajouter des statistiques et des graphiques.
- Améliorer l'expérience utilisateur sur mobile.

---

##  Auteur

**Oumaima Boushma**

Projet réalisé dans le cadre de mon parcours de formation en développement web à **YouCode**.

---



