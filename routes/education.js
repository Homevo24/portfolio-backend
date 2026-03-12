/**
 * routes/education.js — Formations / Éducation
 */
const express = require('express');
const router = express.Router();
const db = require('../database');
const auth = require('../middleware/auth');

router.get('/',       (req, res) => res.json(db.prepare('SELECT * FROM education ORDER BY year_end DESC').all()));
router.post('/', auth, (req, res) => {
  const { degree, school, year_start, year_end, description } = req.body;
  const r = db.prepare('INSERT INTO education (degree, school, year_start, year_end, description) VALUES (?, ?, ?, ?, ?)').run(degree, school, year_start, year_end, description);
  res.status(201).json({ id: r.lastInsertRowid });
});
router.put('/:id', auth, (req, res) => {
  const { degree, school, year_start, year_end, description } = req.body;
  db.prepare('UPDATE education SET degree=?, school=?, year_start=?, year_end=?, description=? WHERE id=?').run(degree, school, year_start, year_end, description, req.params.id);
  res.json({ message: 'Formation mise à jour.' });
});
router.delete('/:id', auth, (req, res) => {
  db.prepare('DELETE FROM education WHERE id=?').run(req.params.id);
  res.json({ message: 'Supprimé.' });
});

module.exports = router;
