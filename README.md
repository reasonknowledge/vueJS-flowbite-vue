# vue1

Application web développée avec Vue 3 et Vite, utilisant Vue Router pour la navigation et Tailwind CSS + PrimeVue pour le design.

## 🚀 Technologies utilisées

- **Vue 3** - Framework JavaScript progressif
- **Vite** - Outil de build ultra-rapide
- **Vue Router** - Routage côté client
- **Tailwind CSS** - Framework CSS utility-first
- **PrimeVue** - Bibliothèque de composants UI
- **Flowbite Vue** - Composants UI basés sur Tailwind

## 📁 Structure du projet

```
vueJS-flowbite-vue/
├── .vscode/              # Configuration VS Code (paramètres et extensions recommandées)
├── public/               # Fichiers statiques publics
├── src/
│   ├── assets/          # Ressources (images, CSS de base)
│   ├── components/      # Composants Vue réutilisables
│   ├── icons/           # Composants d'icônes
│   ├── pages/           # Pages de l'application
│   │   ├── App.vue      # Composant racine
│   │   ├── Home.vue     # Page d'accueil
│   │   ├── Service.vue  # Page des services
│   │   └── Contact.vue  # Page de contact
│   ├── routes/          # Configuration du routage
│   │   └── routes.js    # Définition des routes
│   ├── main.js          # Point d'entrée de l'application
│   └── main.css         # Styles globaux
├── vite.config.js       # Configuration Vite
└── package.json         # Dépendances et scripts npm
```

## 🛣️ Routes disponibles

- `/` - Page d'accueil (Home)
- `/services` - Page des services
- `/contact` - Page de contact

## ⚙️ Configuration VS Code

Le dossier `.vscode/` contient :
- **settings.json** : Configuration du nesting de fichiers dans l'explorateur pour une meilleure organisation
- **extensions.json** : Recommandation de l'extension Vue.volar pour un meilleur support Vue 3

## 📦 Installation

Installez les dépendances du projet :

```sh
npm install
```

## 🛠️ Commandes disponibles

### Développement

Lance le serveur de développement avec rechargement à chaud :

```sh
npm run dev
```

L'application sera accessible sur `http://localhost:5173` (ou un autre port si celui-ci est occupé).

### Build de production

Compile et minifie le code pour la production :

```sh
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Prévisualisation du build

Prévisualise le build de production localement :

```sh
npm run preview
```

## 🎨 Configuration de l'IDE

### Configuration recommandée

- **VSCode** : [Télécharger VS Code](https://code.visualstudio.com/)
- **Volar** : Extension Vue 3 recommandée - [Installer Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
  - ⚠️ **Important** : Désactivez l'extension Vetur si elle est installée (incompatible avec Vue 3)

L'extension Volar sera automatiquement suggérée grâce au fichier `.vscode/extensions.json`.

## 📚 Personnalisation

Pour personnaliser la configuration de Vite, consultez la [Documentation officielle de Vite](https://vite.dev/config/).

## 🔧 Dépendances principales

- `vue` ^3.5.17 - Framework Vue.js
- `vue-router` ^4.5.1 - Routage pour Vue
- `vite` ^7.0.0 - Build tool
- `tailwindcss` ^4.1.11 - Framework CSS
- `primevue` ^4.3.6 - Composants UI
- `flowbite-vue` ^0.2.1 - Composants Flowbite pour Vue

