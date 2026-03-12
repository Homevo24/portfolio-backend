const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth',      require('./routes/auth'));
app.use('/api/profile',   require('./routes/profile'));
app.use('/api/projects',  require('./routes/projects'));
app.use('/api/skills',    require('./routes/skills'));
app.use('/api/education', require('./routes/education'));

app.get('/api/portfolio', (req, res) => {
  db.read();
  res.json({
    profile:   db.data.profile,
    projects:  db.data.projects.filter(p => p.visible),
    skills:    db.data.skills,
    education: db.data.education,
  });
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
