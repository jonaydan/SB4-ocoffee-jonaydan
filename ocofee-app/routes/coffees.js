const express = require('express');
const router = express.Router();
const { Coffee, Country, Category } = require('../models');

// Route pour afficher tous les cafés
router.get('/', async (req, res) => {
  const coffees = await Coffee.findAll({
    include: [Country, Category]
  });
  res.render('coffees', { coffees });
});

module.exports = router;

