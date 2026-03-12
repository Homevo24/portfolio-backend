/**
 * routes/projects.js — CRUD Projets
 */

const express = require('express');
const router = express.Router();
const db = require('../database');
const auth = require('../middleware/auth');

// GET /api/projects — Tous les projets (public)
router.get('/', (req, res) => {
  const projects = db.prepare('SELECT * FROM projects WHERE visible = 1 ORDER BY created_at DESC').all();
  // Parse tech_stack JSON
  res.json(projects.map(p => ({ ...p, tech_stack: JSON.parse(p.tech_stack || '[]') })));
});

// POST /api/projects — Créer un projet (admin)
router.post('/', auth, (req, res) => {
  const { title, description, image_url, project_url, tech_stack } = req.body;
  if (!title) return res.status(400).json({ error: 'Le titre est requis.' });

  const result = db.prepare(`
    INSERT INTO projects (title, description, image_url, project_url, tech_stack)
    VALUES (?, ?, ?, ?, ?)
  `).run(title, description, image_url, project_url, JSON.stringify(tech_stack || []));

  res.status(201).json({ id: result.lastInsertRowid, message: 'Projet créé.' });
});

// PUT /api/projects/:id — Modifier un projet (admin)
router.put('/:id', auth, (req, res) => {
  const { title, description, image_url, project_url, tech_stack, visible } = req.body;
  
  db.prepare(`
    UPDATE projects 
    SET title=?, description=?, image_url=?, project_url=?, tech_stack=?, visible=?
    WHERE id=?
  `).run(title, description, image_url, project_url, JSON.stringify(tech_stack || []), visible ?? 1, req.params.id);

  res.json({ message: 'Projet mis à jour.' });
});

// DELETE /api/projects/:id — Supprimer un projet (admin)
router.delete('/:id', auth, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
  res.json({ message: 'Projet supprimé.' });
});

module.exports = router;
