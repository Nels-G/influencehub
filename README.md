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
│   │   │   ├── settings.cpython-312.pyc
│   │   │   ├── urls.cpython-312.pyc
│   │   │   ├── wsgi.cpython-312.pyc
│   │   │   └── __init__.cpython-312.pyc
│   │   ├── settings.py             # Configuration principale
│   │   ├── urls.py                 # URLs principales
│   │   ├── wsgi.py                 # Configuration WSGI
│   │   ├── asgi.py                 # Configuration ASGI
│   │   └── __init__.py
│   ├── influencers/                # App Django influenceurs
│   │   ├── migrations/             # Migrations base de données
│   │   │   ├── __pycache__/
│   │   │   │   ├── 0001_initial.cpython-312.pyc
│   │   │   │   └── __init__.cpython-312.pyc
│   │   │   ├── 0001_initial.py
│   │   │   └── __init__.py
│   │   ├── __pycache__/
│   │   │   ├── admin.cpython-312.pyc
│   │   │   ├── apps.cpython-312.pyc
│   │   │   ├── models.cpython-312.pyc
│   │   │   ├── serializers.cpython-312.pyc
│   │   │   ├── urls.cpython-312.pyc
│   │   │   ├── views.cpython-312.pyc
│   │   │   └── __init__.cpython-312.pyc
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
│   │   ├── assets/                 # Ressources statiques
│   │   │   └── react.svg
│   │   ├── components/             # Composants réutilisables
│   │   │   ├── CallToActionSection/
│   │   │   │   ├── CallToActionSection.css
│   │   │   │   └── CallToActionSection.jsx
│   │   │   ├── Dashboard/          # Composants dashboard
│   │   │   │   ├── HeaderAdminComponent/
│   │   │   │   │   ├── AdminHeader.css
│   │   │   │   │   └── AdminHeader.jsx
│   │   │   │   ├── Sidebar/
│   │   │   │   │   ├── SidebarComponent.css
│   │   │   │   │   └── SidebarComponent.jsx
│   │   │   │   ├── StatAdmin/
│   │   │   │   │   ├── StatAdminComponent.css
│   │   │   │   │   └── StatAdminComponent.jsx
│   │   │   │   └── UserList/
│   │   │   │       ├── UserListe.css
│   │   │   │       └── UserListe.jsx
│   │   │   ├── Footer/
│   │   │   ├── FormComponent/      # Formulaire principal
│   │   │   │   ├── FormComponent.css
│   │   │   │   └── FormComponent.jsx
│   │   │   ├── Header/
│   │   │   │   ├── HeaderComponent.css
│   │   │   │   └── HeaderComponent.jsx
│   │   │   ├── Hero/
│   │   │   │   ├── HeroComponent.css
│   │   │   │   └── HeroComponent.jsx
│   │   │   ├── LandingComponent/
│   │   │   ├── modal/              # Modales/popups
│   │   │   │   ├── popup.css
│   │   │   │   └── popup.jsx
│   │   │   └── PresentationSection/
│   │   │       ├── PresentationSection.css
│   │   │       └── PresentationSection.jsx
│   │   ├── Contexts/               # Contexts React
│   │   │   └── SidebarContext.jsx
│   │   ├── pages/                  # Pages principales
│   │   │   ├── Dashboard/
│   │   │   │   └── dashboard/
│   │   │   │       ├── dashboardPage.css
│   │   │   │       └── dashboardPage.jsx
│   │   │   ├── FormPage/
│   │   │   │   ├── FormPage.css
│   │   │   │   └── FormPage.jsx
│   │   │   └── LandingPage/
│   │   │       ├── LandingPage.css
│   │   │       └── LandingPage.jsx
│   │   ├── services/               # Services API
│   │   │   ├── api.js              # Configuration API
│   │   │   └── influencerService.js # Service influenceurs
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

## 🔌 Architecture API et Backend

### Endpoints API disponibles

```
BASE_URL: http://localhost:8000/api/

POST   /api/influencers/     # Créer un nouvel influenceur
GET    /api/influencers/     # Récupérer tous les influenceurs
GET    /api/influencers/{id}/ # Récupérer un influenceur par ID
PUT    /api/influencers/{id}/ # Mettre à jour un influenceur
DELETE /api/influencers/{id}/ # Supprimer un influenceur
GET    /api/stats/          # Récupérer les statistiques
```

### Modèles de données

#### Influencer Model
```python
{
  "id": 1,
  "first_name": "Nelson",
  "last_name": "Parfait", 
  "email": "nelson@example.com",
  "phone": "+228 12 34 56 78",
  "country": "Togo",
  "city": "Lomé",
  "age_range": "26-30",
  "main_language": ["fr", "en", "ewe"],
  "description": "Créateur de contenu tech et lifestyle",
  "website": "https://nelson.com",
  "niches": ["Tech", "Lifestyle"],
  "created_at": "2025-09-23T10:30:00Z",
  "is_approved": false,
  "social_networks": [...]
}
```

#### SocialNetwork Model
```python
{
  "platform": "Instagram",
  "handle": "@nelson_tech",
  "followers": 50000,
  "engagement": 3.5
}
```

### Configuration Django

#### settings.py - Configuration principale
```python
# Configuration CORS pour React
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",  # Vite dev server
    "http://127.0.0.1:5173",
]

# Configuration base de données
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Apps installées
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',
    'influencers',
]
```

#### urls.py - Routage principal
```python
urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('influencers.urls')),
]
```

### Services Frontend

#### api.js - Configuration Axios
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteurs pour gestion d'erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
```

#### influencerService.js - Service métier
```javascript
export const influencerService = {
  createInfluencer: async (data) => {
    const response = await api.post('/influencers/', data);
    return response.data;
  },
  
  getAllInfluencers: async () => {
    const response = await api.get('/influencers/');
    return response.data;
  },
  
  getStats: async () => {
    const response = await api.get('/stats/');
    return response.data;
  }
};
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

## 🧪 Tests et Validation

### Tests Backend Django

```bash
# Lancer tous les tests
python manage.py test

# Tests avec coverage
pip install coverage
coverage run --source='.' manage.py test
coverage report
coverage html  # Génère un rapport HTML

# Tests spécifiques
python manage.py test influencers.tests
```

### Tests Frontend (si configurés)

```bash
cd influencehub_frontend

# Tests unitaires
npm test

# Tests e2e (si Cypress configuré)
npm run test:e2e

# Coverage
npm run test:coverage
```

### Validation manuelle

```bash
# Test de l'API avec curl
curl -X POST http://localhost:8000/api/influencers/ \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Test",
    "last_name": "User",
    "email": "test@example.com",
    "phone": "+228 12 34 56 78",
    "country": "Togo",
    "city": "Lomé",
    "age_range": "26-30",
    "main_language": ["fr"],
    "description": "Test description",
    "niches": ["Tech"],
    "social_networks": [
      {
        "platform": "Instagram",
        "handle": "@test",
        "followers": 1000
      }
    ]
  }'
```

---

## 🔐 Variables d'environnement

### Backend (.env)

Créez un fichier `.env` dans le dossier `influencehub_backend/` :

```env
# Django
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Base de données (si PostgreSQL)
DB_NAME=influencehub_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432

# Email (pour les notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
EMAIL_USE_TLS=True
DEFAULT_FROM_EMAIL=noreply@influencehub.com

# CORS (pour production)
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### Frontend (.env)

Créez un fichier `.env` dans le dossier `influencehub_frontend/` :

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000/api
VITE_API_TIMEOUT=10000

# App Configuration
VITE_APP_NAME=InfluenceHub
VITE_APP_VERSION=1.0.0

# Analytics (si utilisé)
VITE_GA_TRACKING_ID=your-google-analytics-id
```

---

## 📊 Base de données

### Migrations Django

```bash
# Créer une migration après modification des modèles
python manage.py makemigrations

# Appliquer les migrations
python manage.py migrate

# Voir l'état des migrations
python manage.py showmigrations

# Migration spécifique
python manage.py migrate influencers 0001

# Annuler une migration
python manage.py migrate influencers 0000  # Revient à l'état initial
```

### Gestion des données

```bash
# Créer un superutilisateur
python manage.py createsuperuser

# Interface admin Django : http://localhost:8000/admin/

# Exporter des données
python manage.py dumpdata influencers.Influencer --format=json > influencers_backup.json

# Importer des données
python manage.py loaddata influencers_backup.json

# Shell Django pour manipulation directe
python manage.py shell
>>> from influencers.models import Influencer
>>> influencers = Influencer.objects.all()
>>> print(influencers.count())
```

---

## 🌐 Configuration de production

### Settings de production

Créez `settings_production.py` :

```python
from .settings import *
import os

DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']

# Base de données PostgreSQL
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('DB_NAME'),
        'USER': os.getenv('DB_USER'),
        'PASSWORD': os.getenv('DB_PASSWORD'),
        'HOST': os.getenv('DB_HOST', 'localhost'),
        'PORT': os.getenv('DB_PORT', '5432'),
    }
}

# Sécurité
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
```

### Docker (optionnel)

#### Dockerfile.backend
```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
```

#### Dockerfile.frontend
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html

EXPOSE 80
```

#### docker-compose.yml
```yaml
version: '3.8'

services:
  backend:
    build: ./influencehub_backend
    ports:
      - "8000:8000"
    environment:
      - DEBUG=True
    volumes:
      - ./influencehub_backend:/app

  frontend:
    build: ./influencehub_frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

  db:
    image: postgres:13
    environment:
      POSTGRES_DB: influencehub_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## 📈 Monitoring et Logs

### Logs Django

```python
# Dans settings.py
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'INFO',
            'class': 'logging.FileHandler',
            'filename': 'django.log',
        },
        'console': {
            'level': 'DEBUG',
            'class': 'logging.StreamHandler',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file', 'console'],
            'level': 'INFO',
            'propagate': True,
        },
        'influencers': {
            'handlers': ['file', 'console'],
            'level': 'DEBUG',
            'propagate': True,
        },
    },
}
```

### Commandes de surveillance

```bash
# Surveiller les logs en temps réel
tail -f django.log

# Surveiller les performances
python manage.py runserver --verbosity=2

# Vérifier la santé de l'application
curl -f http://localhost:8000/api/stats/ || echo "API down"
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
