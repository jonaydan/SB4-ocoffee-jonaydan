const express = require('express');
const router = express.Router();
const { Coffee, Country, Category } = require('../models');

// Route pour afficher tous les cafés
router.get('/', async (req, res) => {
  try {
    const coffees = await Coffee.findAll({
      include: [Country, Category]
    });
    res.render('coffees', { coffees });
  } catch (error) {
    console.error("Erreur lors de la récupération des cafés :", error);
    res.status(500).send("Erreur serveur");
  }
});

module.exports = router;



