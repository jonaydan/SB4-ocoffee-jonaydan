const express = require('express');
const router = express.Router();
const { Cafe, Pays, Caracteristique } = require('../models');

// Route pour afficher tous les cafés
router.get('/', async (req, res) => {
  const cafes = await Cafe.findAll({
    include: [Pays, Caracteristique]
  });
  res.render('cafes', { cafes });
});

module.exports = router;
