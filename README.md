# Documentation Git - Projet InfluenceHub

## 📋 Table des matières
1. [Structure du projet](#structure-du-projet)
2. [Configuration initiale](#configuration-initiale)
3. [Installation et configuration](#installation-et-configuration)
4. [Commandes Git essentielles](#commandes-git-essentielles)
5. [Workflow de développement](#workflow-de-développement)
6. [Déploiement](#déploiement)
7. [Maintenance](#maintenance)

---

## 🏗️ Structure du projet

```
influencehub/
├── influencehub_backend/           # API Django REST
│   ├── influencehub_backend/       # Configuration Django
│   │   ├── __pycache__/
│   │   ├── settings.py             # Configuration principale
│   │   ├── urls.py                 # URLs principales
│   │   ├── wsgi.py                 # Configuration WSGI
│   │   ├── asgi.py                 # Configuration ASGI
│   │   └── __init__.py
│   ├── influencers/                # App Django influenceurs
│   │   ├── migrations/             # Migrations base de données
│   │   ├── __pycache__/
│   │   ├── models.py               # Modèles de données
│   │   ├── serializers.py          # Sérialiseurs DRF
│   │   ├── views.py                # Vues API
│   │   ├── urls.py                 # URLs de l'app
│   │   ├── admin.py                # Interface admin
│   │   ├── apps.py                 # Configuration de l'app
│   │   ├── tests.py                # Tests unitaires
│   │   └── __init__.py
│   ├── venv/                       # Environnement virtuel Python
│   ├── manage.py                   # Script de gestion Django
│   ├── requirements.txt            # Dépendances Python
│   └── test_db.py                  # Script de test base de données
├── influencehub_frontend/          # Interface React
│   ├── node_modules/               # Dépendances Node.js
│   ├── public/                     # Fichiers publics
│   ├── src/                        # Code source React
│   │   ├── components/             # Composants réutilisables
│   │   │   ├── CallToActionSection/
│   │   │   ├── Dashboard/          # Composants dashboard
│   │   │   ├── Footer/
│   │   │   ├── FormComponent/      # Formulaire principal
│   │   │   ├── Header/
│   │   │   ├── Hero/
│   │   │   ├── LandingComponent/
│   │   │   ├── modal/              # Modales/popups
│   │   │   └── PresentationSection/
│   │   ├── pages/                  # Pages principales
│   │   │   ├── Dashboard/
│   │   │   ├── FormPage/
│   │   │   └── LandingPage/
│   │   ├── Contexts/               # Contexts React
│   │   ├── services/               # Services API
│   │   │   └── api.js              # Configuration API
│   │   ├── assets/                 # Ressources statiques
│   │   ├── App.jsx                 # Composant principal
│   │   ├── main.jsx                # Point d'entrée
│   │   └── index.css               # Styles globaux
│   ├── .gitignore                  # Fichiers ignorés par Git
│   ├── package.json                # Configuration npm
│   ├── package-lock.json           # Verrous des dépendances
│   ├── vite.config.js              # Configuration Vite
│   ├── eslint.config.js            # Configuration ESLint
│   ├── index.html                  # Template HTML principal
│   └── README.md                   # Documentation frontend
└── README.md                       # Documentation générale
```

---

## ⚙️ Configuration initiale

### 1. Initialisation du dépôt Git

```bash
# Dans le répertoire racine du projet
cd C:\Users\Nelson Parfait\Desktop\influencehub

# Initialiser le dépôt Git
git init

# Configurer votre identité
git config user.name "Nelson Parfait"
git config user.email "votre.email@exemple.com"

# Configurer la branche principale (optionnel)
git config init.defaultBranch main
```

### 2. Création du .gitignore global

Créez un fichier `.gitignore` à la racine du projet :

```gitignore
# Environnements virtuels Python
venv/
env/
.env
.venv

# Fichiers Python
__pycache__/
*.pyc
*.pyo
*.pyd
.Python
*.so
.coverage
.pytest_cache/
dist/
build/

# Base de données
*.db
*.sqlite3
db.sqlite3

# Logs
*.log
logs/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Node.js (déjà présent dans frontend)
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Variables d'environnement
.env.local
.env.development.local
.env.test.local
.env.production.local

# Fichiers temporaires
*.tmp
*.temp
.cache/
```

---

## 🚀 Installation et configuration

### Backend Django

```bash
# Aller dans le dossier backend
cd influencehub_backend

# Activer l'environnement virtuel
# Windows PowerShell
.\venv\Scripts\Activate.ps1
# Windows CMD
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Créer les migrations
python manage.py makemigrations

# Appliquer les migrations
python manage.py migrate

# Créer un superutilisateur (optionnel)
python manage.py createsuperuser

# Lancer le serveur de développement
python manage.py runserver
```

### Frontend React

```bash
# Aller dans le dossier frontend
cd influencehub_frontend

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Construire pour la production
npm run build
```

---

## 🔧 Commandes Git essentielles

### Commandes de base

```bash
# Vérifier le statut
git status

# Ajouter des fichiers
git add .                    # Tous les fichiers
git add filename.py          # Fichier spécifique
git add *.py                 # Tous les fichiers Python

# Faire un commit
git commit -m "Message descriptif du commit"

# Pousser vers le dépôt distant
git push origin main

# Tirer les dernières modifications
git pull origin main

# Voir l'historique des commits
git log --oneline
```

### Gestion des branches

```bash
# Créer une nouvelle branche
git checkout -b feature/nouvelle-fonctionnalite

# Changer de branche
git checkout main
git checkout feature/nouvelle-fonctionnalite

# Lister toutes les branches
git branch -a

# Fusionner une branche
git checkout main
git merge feature/nouvelle-fonctionnalite

# Supprimer une branche
git branch -d feature/nouvelle-fonctionnalite
```

### Commandes avancées

```bash
# Annuler le dernier commit (garder les changements)
git reset --soft HEAD~1

# Annuler complètement le dernier commit
git reset --hard HEAD~1

# Voir les différences
git diff                     # Changements non stagés
git diff --staged            # Changements stagés
git diff HEAD~1              # Différences avec le commit précédent

# Stasher des changements temporairement
git stash
git stash pop

# Voir les fichiers ignorés
git status --ignored
```

---

## 🔄 Workflow de développement

### Workflow recommandé (GitFlow simplifié)

```bash
# 1. Partir de la branche principale
git checkout main
git pull origin main

# 2. Créer une branche pour votre fonctionnalité
git checkout -b feature/nom-fonctionnalite

# 3. Développer votre fonctionnalité
# Faire des commits réguliers
git add .
git commit -m "feat: ajouter validation formulaire"

# 4. Pousser la branche
git push origin feature/nom-fonctionnalite

# 5. Créer une Pull Request (sur GitHub/GitLab)
# Ou fusionner localement si vous travaillez seul

# 6. Fusionner dans main
git checkout main
git merge feature/nom-fonctionnalite
git push origin main

# 7. Nettoyer
git branch -d feature/nom-fonctionnalite
```

### Convention de nommage des commits

Utilisez la convention Conventional Commits :

```bash
git commit -m "feat: ajouter authentification utilisateur"
git commit -m "fix: corriger validation email"
git commit -m "docs: mettre à jour README"
git commit -m "style: formater le code"
git commit -m "refactor: restructurer les composants"
git commit -m "test: ajouter tests unitaires"
git commit -m "chore: mettre à jour dépendances"
```

### Types de commits recommandés :

- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation
- `style`: Formatage, pas de changement de code
- `refactor`: Refactoring du code
- `test`: Ajout ou modification de tests
- `chore`: Tâches de maintenance

---

## 🚀 Déploiement

### Préparation pour le déploiement

```bash
# 1. S'assurer que tout est committé
git status
git add .
git commit -m "chore: préparer pour déploiement"

# 2. Créer un tag de version
git tag -a v1.0.0 -m "Version 1.0.0 - Première version stable"
git push origin --tags

# 3. Construire le frontend
cd influencehub_frontend
npm run build

# 4. Collecter les fichiers statiques Django (si nécessaire)
cd ../influencehub_backend
python manage.py collectstatic --noinput

# 5. Créer une branche de production
git checkout -b production
git push origin production
```

### Script de déploiement automatique

Créez un fichier `deploy.sh` :

```bash
#!/bin/bash

# Script de déploiement InfluenceHub

echo "🚀 Début du déploiement..."

# Tirer les dernières modifications
git pull origin main

# Backend
echo "📦 Mise à jour du backend..."
cd influencehub_backend
source venv/bin/activate  # ou .\venv\Scripts\Activate.ps1 sur Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput

# Frontend
echo "🎨 Construction du frontend..."
cd ../influencehub_frontend
npm install
npm run build

echo "✅ Déploiement terminé !"
```

---

## 🔧 Maintenance

### Mise à jour des dépendances

```bash
# Backend Python
cd influencehub_backend
pip list --outdated
pip install --upgrade package-name
pip freeze > requirements.txt

# Frontend Node.js
cd influencehub_frontend
npm outdated
npm update
```

### Nettoyage du dépôt

```bash
# Nettoyer les branches fusionnées
git branch --merged main | grep -v main | xargs -n 1 git branch -d

# Nettoyer les références distantes
git remote prune origin

# Voir la taille du dépôt
git count-objects -vH
```

### Sauvegarde et archivage

```bash
# Créer une archive du projet
git archive --format=zip --output=influencehub-backup.zip HEAD

# Créer un bundle (backup complet avec historique)
git bundle create influencehub-backup.bundle --all
```

### Résolution de problèmes courants

```bash
# Problème : Fichiers non trackés après .gitignore
git rm --cached filename
git commit -m "fix: retirer fichier du tracking"

# Problème : Commit avec le mauvais message
git commit --amend -m "Nouveau message"

# Problème : Fichier ajouté par erreur
git reset HEAD filename
git checkout -- filename

# Problème : Merge conflict
# 1. Résoudre manuellement les conflits dans les fichiers
# 2. Marquer comme résolu
git add filename
git commit -m "resolve: fusionner les conflits"
```

---

## 📝 Commandes spécifiques au projet

### Scripts personnalisés recommandés

Ajoutez ces alias Git pour faciliter le travail :

```bash
# Dans votre .gitconfig ou avec git config
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'
```

### Commandes de développement quotidien

```bash
# Démarrer une session de développement
cd C:\Users\Nelson\ Parfait\Desktop\influencehub
git status
git pull origin main

# Démarrer backend et frontend simultanément (Windows)
# Terminal 1 : Backend
cd influencehub_backend
.\venv\Scripts\Activate.ps1
python manage.py runserver

# Terminal 2 : Frontend
cd influencehub_frontend
npm run dev

# Fin de session
git add .
git commit -m "feat: [description des changements]"
git push origin main
```

---

## 🔗 Ressources utiles

- [Documentation Git officielle](https://git-scm.com/doc)
- [Django Documentation](https://docs.djangoproject.com/)
- [React Documentation](https://react.dev/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

*InfluenceHub - Version 1.0*
