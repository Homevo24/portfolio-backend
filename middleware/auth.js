/**
 * middleware/auth.js — Vérification du token JWT
 */

const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'portfolio-secret-gl-2025';

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ error: 'Token manquant. Connexion requise.' });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Token invalide ou expiré.' });
  }
};
