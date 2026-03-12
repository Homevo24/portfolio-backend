/**
 * database.js — Initialisation et connexion SQLite
 */

const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'data', 'portfolio.db'));

// Active le WAL mode pour de meilleures performances
db.pragma('journal_mode = WAL');

// ─── Création des tables ─────────────────────────────────────────────────────
db.exec(`
  -- Table profil (données de base)
  CREATE TABLE IF NOT EXISTS profile (
    id          INTEGER PRIMARY KEY,
    name        TEXT    NOT NULL DEFAULT 'Gnahoui Leger',
    title       TEXT    NOT NULL DEFAULT 'Développeur Web',
    bio         TEXT,
    email       TEXT,
    phone       TEXT,
    location    TEXT,
    avatar_url  TEXT,
    github_url  TEXT,
    linkedin_url TEXT,
    twitter_url  TEXT,
    facebook_url TEXT,
    updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Table projets
  CREATE TABLE IF NOT EXISTS projects (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT    NOT NULL,
    description TEXT,
    image_url   TEXT,
    project_url TEXT,
    tech_stack  TEXT,   -- JSON array ex: '["HTML","CSS","JS"]'
    visible     INTEGER DEFAULT 1,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Table compétences (skills)
  CREATE TABLE IF NOT EXISTS skills (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    category    TEXT    NOT NULL DEFAULT 'software', -- 'software' | 'language' | 'personal'
    percentage  INTEGER DEFAULT 0,  -- 0-100
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Table formations / éducation
  CREATE TABLE IF NOT EXISTS education (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    degree      TEXT    NOT NULL,
    school      TEXT    NOT NULL,
    year_start  TEXT,
    year_end    TEXT,
    description TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Table utilisateur dashboard (admin)
  CREATE TABLE IF NOT EXISTS users (
    id          INTEGER PRIMARY KEY,
    username    TEXT    NOT NULL UNIQUE,
    password_hash TEXT  NOT NULL,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// ─── Données initiales (seed) ────────────────────────────────────────────────
const profileExists = db.prepare('SELECT id FROM profile LIMIT 1').get();
if (!profileExists) {
  db.prepare(`
    INSERT INTO profile (name, title, bio, email, phone, location, github_url, linkedin_url, twitter_url, facebook_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    'Gnahoui Leger',
    'Développeur Web',
    'Développeur web junior passionné avec une forte sensibilité design.',
    'gnahouileger32@gmail.com',
    '+229 90 15 85 16',
    'Calavi, Bénin',
    'https://github.com/Homevo24',
    'https://www.linkedin.com/in/léger-gnahoui-b38a63280',
    'https://x.com/l_gnahoui',
    'https://www.facebook.com/share/19GqLEiaJ3/'
  );

  // Projets initiaux
  const insertProject = db.prepare(`
    INSERT INTO projects (title, description, image_url, project_url, tech_stack)
    VALUES (?, ?, ?, ?, ?)
  `);
  insertProject.run('Portfolio Personnel', 'Site web moderne pour présenter mon parcours.', 'https://i.pinimg.com/1200x/a7/c7/af/a7c7af57c90883f4039459bac31a9ea7.jpg', 'https://homevo24.github.io/Portfolio-GL/', '["HTML","CSS","JavaScript"]');
  insertProject.run('Site WordPress – Mécanique Auto', 'Site vitrine avec prise de rendez-vous en ligne.', 'https://i.pinimg.com/1200x/9a/5b/71/9a5b7197916fd9a951ac7b3ec2166cbd.jpg', 'https://gael.monart.digital/', '["WordPress","PHP","SEO"]');

  // Skills initiaux
  const insertSkill = db.prepare(`INSERT INTO skills (name, category, percentage) VALUES (?, ?, ?)`);
  insertSkill.run('HTML/CSS', 'software', 90);
  insertSkill.run('JavaScript', 'software', 75);
  insertSkill.run('React', 'software', 60);
  insertSkill.run('Vue.js', 'software', 50);
  insertSkill.run('WordPress', 'software', 80);
  insertSkill.run('Git & GitHub', 'software', 70);
  insertSkill.run('Français', 'language', 100);
  insertSkill.run('Anglais', 'language', 45);

  // Education
  db.prepare(`INSERT INTO education (degree, school, year_start, year_end) VALUES (?, ?, ?, ?)`).run('Développement Web', 'EIG Bénin', '2024', 'En cours');
  db.prepare(`INSERT INTO education (degree, school, year_start, year_end) VALUES (?, ?, ?, ?)`).run('Baccalauréat série D', 'CS St FABIEN', '2021', '2022');

  console.log('✅ Base de données initialisée avec les données de départ.');
}

module.exports = db;
