/**
 * routes/profile.js — Profil personnel
 */
const express = require('express');
const router = express.Router();
const db = require('../database');
const auth = require('../middleware/auth');

router.get('/', (req, res) => {
  res.json(db.prepare('SELECT * FROM profile LIMIT 1').get());
});

router.put('/', auth, (req, res) => {
  const { name, title, bio, email, phone, location, avatar_url, github_url, linkedin_url, twitter_url, facebook_url } = req.body;
  db.prepare(`
    UPDATE profile SET name=?, title=?, bio=?, email=?, phone=?, location=?,
    avatar_url=?, github_url=?, linkedin_url=?, twitter_url=?, facebook_url=?,
    updated_at=CURRENT_TIMESTAMP WHERE id=1
  `).run(name, title, bio, email, phone, location, avatar_url, github_url, linkedin_url, twitter_url, facebook_url);
  res.json({ message: 'Profil mis à jour.' });
});

module.exports = router;
