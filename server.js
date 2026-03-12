/**
 * Portfolio Backend — Server Principal
 * Stack: Node.js + Express + SQLite (via better-sqlite3)
 * Run: node server.js
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares ─────────────────────────────────────────────────────────────
app.use(cors({ origin: '*' })); // En production, remplace * par ton domaine
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/profile',   require('./routes/profile'));
app.use('/api/projects',  require('./routes/projects'));
app.use('/api/skills',    require('./routes/skills'));
app.use('/api/education', require('./routes/education'));

// ─── Route publique — toutes les données du portfolio ────────────────────────
app.get('/api/portfolio', (req, res) => {
  try {
    const data = {
      profile:   db.prepare('SELECT * FROM profile LIMIT 1').get(),
      projects:  db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all(),
      skills:    db.prepare('SELECT * FROM skills ORDER BY category, name').all(),
      education: db.prepare('SELECT * FROM education ORDER BY year_end DESC').all(),
    };
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Servir le dashboard (fichier HTML) ──────────────────────────────────────
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
  console.log(`🎛️  Dashboard : http://localhost:${PORT}/dashboard`);
});
