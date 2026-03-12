# 🎛️ Portfolio Backend — GL Dashboard

Backend + Dashboard admin pour le portfolio de Gnahoui Leger.

## 🏗️ Architecture

```
portfolio-backend/
├── server.js          → Serveur Express principal
├── database.js        → SQLite (init + seed automatique)
├── package.json
├── middleware/
│   └── auth.js        → Vérification JWT
├── routes/
│   ├── auth.js        → Login / Création compte
│   ├── profile.js     → GET/PUT profil
│   ├── projects.js    → CRUD projets
│   ├── skills.js      → CRUD compétences
│   └── education.js   → CRUD formations
├── data/
│   └── portfolio.db   → Base SQLite (créée automatiquement)
└── public/
    └── dashboard.html → Interface admin
```

## 🚀 Installation

```bash
# 1. Installe les dépendances
npm install

# 2. Démarre le serveur
npm start
# ou en dev avec rechargement auto :
npm run dev
```

## ⚙️ Première utilisation

### 1. Crée ton compte admin (une seule fois)
```bash
curl -X POST http://localhost:3000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"ton-mot-de-passe-fort"}'
```

### 2. Ouvre le dashboard
→ http://localhost:3000/dashboard

### 3. Connecte-toi avec tes identifiants

---

## 🌐 Endpoints API

| Méthode | Route               | Auth | Description              |
|---------|---------------------|------|--------------------------|
| GET     | /api/portfolio      | ❌   | Toutes les données       |
| GET     | /api/profile        | ❌   | Profil public            |
| PUT     | /api/profile        | ✅   | Modifier le profil       |
| GET     | /api/projects       | ❌   | Liste des projets        |
| POST    | /api/projects       | ✅   | Créer un projet          |
| PUT     | /api/projects/:id   | ✅   | Modifier un projet       |
| DELETE  | /api/projects/:id   | ✅   | Supprimer un projet      |
| GET     | /api/skills         | ❌   | Compétences              |
| POST    | /api/skills         | ✅   | Ajouter une compétence   |
| PUT     | /api/skills/:id     | ✅   | Modifier                 |
| DELETE  | /api/skills/:id     | ✅   | Supprimer                |
| GET     | /api/education      | ❌   | Formations               |
| POST    | /api/education      | ✅   | Ajouter une formation    |
| DELETE  | /api/education/:id  | ✅   | Supprimer                |
| POST    | /api/auth/login     | ❌   | Se connecter             |
| POST    | /api/auth/setup     | ❌   | Créer compte admin (1x)  |

---

## 🔗 Intégrer l'API dans ton portfolio frontend

Dans chaque page HTML, remplace les données statiques par un fetch :

```javascript
// Dans tes fichiers HTML (index.html, about.html, etc.)
fetch('http://localhost:3000/api/portfolio')
  .then(r => r.json())
  .then(data => {
    // Ex : mise à jour dynamique du nom
    document.querySelector('.hero-title').textContent = data.profile.name;
    
    // Ex : afficher les projets dynamiquement
    data.projects.forEach(project => {
      // créer les cards de projet...
    });
  });
```

---

## ☁️ Déploiement (options recommandées)

| Hébergeur     | Prix  | Notes                          |
|---------------|-------|--------------------------------|
| **Railway**   | Gratuit → $5/mo | Très simple, supporte SQLite |
| **Render**    | Gratuit        | Bon pour petits projets      |
| **VPS Hostinger** | ~$4/mo  | Contrôle total               |
| **Vercel**    | Gratuit        | Idéal mais serverless = pas SQLite → utilise PlanetScale ou Neon |

> 💡 Pour un portfolio perso avec peu de trafic, **Railway** est le meilleur choix.

---

## 🔐 Variables d'environnement (production)

```env
PORT=3000
JWT_SECRET=un-secret-tres-long-et-aleatoire-ici
```
