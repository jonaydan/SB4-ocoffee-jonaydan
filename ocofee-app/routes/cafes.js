const express = require('express');
const router = express.Router();
const { Coffee, Country, Category } = require('../models');

// Route pour afficher tous les cafés
router.get('/', async (req, res) => {
  const cafes = await Coffee.findAll({
    include: [Country, Category]
  });
  res.render('cafes', { cafes });
});

module.exports = router;
