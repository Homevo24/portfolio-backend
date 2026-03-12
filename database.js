/**
 * database.js — Base JSON avec fs natif Node.js
 * Aucune dépendance externe — fonctionne partout
 */

const fs   = require('fs');
const path = require('path');

const DATA_DIR  = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'portfolio.json');

// Crée le dossier data si nécessaire
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// Données par défaut (seed)
const DEFAULT_DATA = {
  profile: {
    id: 1,
    name: 'Gnahoui Leger',
    title: 'Développeur Web',
    bio: 'Développeur web junior passionné avec une forte sensibilité design.',
    email: 'gnahouileger32@gmail.com',
    phone: '+229 90 15 85 16',
    location: 'Calavi, Bénin',
    avatar_url: 'Avatar.jpg',
    github_url: 'https://github.com/Homevo24',
    linkedin_url: 'https://www.linkedin.com/in/leger-gnahoui-b38a63280',
    twitter_url: 'https://x.com/l_gnahoui',
    facebook_url: 'https://www.facebook.com/share/19GqLEiaJ3/',
    updated_at: new Date().toISOString()
  },
  projects: [
    { id: 1, title: 'Portfolio Personnel', description: 'Site web moderne pour présenter mon parcours.', image_url: 'https://i.pinimg.com/1200x/a7/c7/af/a7c7af57c90883f4039459bac31a9ea7.jpg', project_url: 'https://homevo24.github.io/Portfolio-GL/', tech_stack: ['HTML','CSS','JavaScript'], visible: true, created_at: new Date().toISOString() },
    { id: 2, title: 'Site WordPress – Mécanique Auto', description: 'Site vitrine avec prise de rendez-vous en ligne.', image_url: 'https://i.pinimg.com/1200x/9a/5b/71/9a5b7197916fd9a951ac7b3ec2166cbd.jpg', project_url: 'https://gael.monart.digital/', tech_stack: ['WordPress','PHP','SEO'], visible: true, created_at: new Date().toISOString() }
  ],
  skills: [
    { id: 1, name: 'HTML/CSS',     category: 'software',  percentage: 90 },
    { id: 2, name: 'JavaScript',   category: 'software',  percentage: 75 },
    { id: 3, name: 'React',        category: 'software',  percentage: 60 },
    { id: 4, name: 'Vue.js',       category: 'software',  percentage: 50 },
    { id: 5, name: 'WordPress',    category: 'software',  percentage: 80 },
    { id: 6, name: 'Git & GitHub', category: 'software',  percentage: 70 },
    { id: 7, name: 'Français',     category: 'language',  percentage: 100 },
    { id: 8, name: 'Anglais',      category: 'language',  percentage: 45 }
  ],
  education: [
    { id: 1, degree: 'Développement Web',    school: 'EIG Bénin',    year_start: '2024', year_end: 'En cours', description: '' },
    { id: 2, degree: 'Baccalauréat série D', school: 'CS St FABIEN', year_start: '2021', year_end: '2022',     description: '' }
  ],
  users: [],
  _nextId: { projects: 3, skills: 9, education: 3 }
};

// Initialise le fichier JSON si inexistant
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_DATA, null, 2));
  console.log('✅ Base de données initialisée.');
}

// ─── API simple ───────────────────────────────────────────────────────────────
const db = {
  read() {
    this.data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  },
  write() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(this.data, null, 2));
  },
  nextId(collection) {
    this.read();
    const id = this.data._nextId[collection] || 1;
    this.data._nextId[collection] = id + 1;
    this.write();
    return id;
  }
};

// Charge les données au démarrage
db.read();

module.exports = db;
