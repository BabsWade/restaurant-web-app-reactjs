# 🍝 PASTA DA NONNA MIA

Un site web moderne et élégant pour le restaurant italien **PASTA DA NONNA MIA**, situé à Bouc-Bel-Air. Ce projet présente une épicerie fine italienne avec service traiteur, développé avec React et Tailwind CSS.

## 🌟 Aperçu

**PASTA DA NONNA MIA** est une épicerie italienne authentique qui propose :
- 🍝 Pâtes fraîches artisanales
- 🍕 Pizzas traditionnelles
- 🧀 Produits italiens importés
- 🍰 Desserts italiens (tiramisu, cannoli...)
- 🥘 Service traiteur pour événements

## 🚀 Fonctionnalités

### ✨ Interface Utilisateur
- **Design responsive** adapté à tous les appareils
- **Animations fluides** avec des transitions CSS personnalisées
- **Vidéos d'arrière-plan** pour une expérience immersive
- **Navigation smooth** entre les sections
- **Panier interactif** avec gestion des quantités

### 📱 Sections Principales
- **Hero Section** - Présentation avec vidéo d'arrière-plan
- **Menu Interactif** - Catalogue des produits par catégories
- **Notre Histoire** - Présentation de l'entreprise familiale
- **Commande & Livraison** - Options de commande et contact
- **Contact** - Formulaire, carte Google Maps, informations pratiques

### 🛒 Système de Panier
- Ajout/suppression d'articles
- Calcul automatique du total
- Interface modale intuitive
- Bouton d'appel direct pour finaliser la commande

## 🛠️ Technologies Utilisées

### Frontend
- **React 18** - Framework JavaScript moderne
- **TypeScript** - Typage statique pour plus de robustesse
- **Tailwind CSS** - Framework CSS utilitaire
- **Lucide React** - Icônes modernes et élégantes
- **Vite** - Outil de build rapide et moderne

### Outils de Développement
- **ESLint** - Linting du code JavaScript/TypeScript
- **PostCSS** - Traitement CSS avancé
- **Autoprefixer** - Compatibilité CSS cross-browser

## 📦 Installation

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Étapes d'installation

1. **Cloner le repository**
```bash
git clone https://github.com/votre-username/pasta-da-nonna.git
cd pasta-da-nonna
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

4. **Installer les packages supplémentaires**
```bash
npm install react-slick slick-carousel lucide-react swiper
```

5. **Ouvrir dans le navigateur**
```
http://localhost:5173
```

## 🏗️ Scripts Disponibles

```bash
# Développement
npm run dev          # Lance le serveur de développement

# Production
npm run build        # Compile le projet pour la production
npm run preview      # Prévisualise la version de production

# Qualité du code
npm run lint         # Vérifie la qualité du code avec ESLint
```

## 📁 Structure du Projet

```
src/
├── components/          # Composants React réutilisables
│   ├── Header.tsx      # Navigation principale
│   ├── Hero.tsx        # Section d'accueil avec vidéo
│   ├── Menu.tsx        # Catalogue des produits
│   ├── Story.tsx       # Histoire de l'entreprise
│   ├── Order.tsx       # Options de commande
│   ├── Contact.tsx     # Formulaire et informations
│   └── Footer.tsx      # Pied de page
├── hooks/              # Hooks React personnalisés
│   └── useScrollAnimation.js  # Animation au scroll
├── App.tsx             # Composant principal
├── main.tsx           # Point d'entrée de l'application
└── index.css          # Styles globaux et animations
```

## 🎨 Personnalisation

### Couleurs du Thème
Le projet utilise les couleurs du drapeau italien :
- **Vert** : `#008C45` - Éléments principaux
- **Rouge** : `#CD212A` - Accents et boutons
- **Blanc/Crème** : Arrière-plans et textes

### Polices
- **Inter** - Police principale pour une lisibilité optimale
- **Italic** - Utilisée pour les éléments de marque

## 📱 Responsive Design

Le site est entièrement responsive avec des breakpoints optimisés :
- **Mobile** : < 768px
- **Tablette** : 768px - 1024px  
- **Desktop** : > 1024px

## 🌐 Déploiement

### Netlify (Recommandé)
```bash
npm run build
# Déployer le dossier 'dist' sur Netlify
```

### Autres Plateformes
Le projet peut être déployé sur :
- Vercel
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront

## 📞 Informations de Contact

**PASTA DA NONNA MIA**
- 📍 Centre commercial Neptuna, RN8, Av. de Violési, 13320 Bouc-Bel-Air
- ☎️ +33 6 72 12 84 43
- ✉️ Pastadanonna13@gmail.com
- 📸 [@pastadanonna.mia](https://www.instagram.com/pastadanonna.mia/)

### Horaires d'Ouverture
- **Mardi - Samedi** : 10h00 - 19h30
- **Dimanche** : 10h00 - 13h00
- **Lundi** : Fermé

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- **Pexels** pour les images et vidéos de qualité
- **Lucide** pour les icônes élégantes
- **Tailwind CSS** pour le framework CSS
- **React** pour le framework JavaScript

---

**Développé avec ❤️ pour PASTA DA NONNA MIA**

*Buon Appetito! 🇮🇹*