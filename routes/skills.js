/**
 * routes/skills.js — Compétences
 */
const express = require('express');
const router = express.Router();
const db = require('../database');
const auth = require('../middleware/auth');

router.get('/',       (req, res) => res.json(db.prepare('SELECT * FROM skills ORDER BY category, percentage DESC').all()));
router.post('/', auth, (req, res) => {
  const { name, category, percentage } = req.body;
  const r = db.prepare('INSERT INTO skills (name, category, percentage) VALUES (?, ?, ?)').run(name, category || 'software', percentage || 0);
  res.status(201).json({ id: r.lastInsertRowid });
});
router.put('/:id', auth, (req, res) => {
  const { name, category, percentage } = req.body;
  db.prepare('UPDATE skills SET name=?, category=?, percentage=? WHERE id=?').run(name, category, percentage, req.params.id);
  res.json({ message: 'Compétence mise à jour.' });
});
router.delete('/:id', auth, (req, res) => {
  db.prepare('DELETE FROM skills WHERE id=?').run(req.params.id);
  res.json({ message: 'Supprimé.' });
});

module.exports = router;

// ─────────────────────────────────────────────────────────────────────────────
// NOTE : Crée routes/education.js de la même façon pour la table education
// ─────────────────────────────────────────────────────────────────────────────
