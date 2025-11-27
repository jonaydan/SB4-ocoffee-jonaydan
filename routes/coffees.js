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

// Route pour afficher le formulaire d'ajout de café
router.get('/add', async (req, res) => {
  try {
    const countries = await Country.findAll();
    const categories = await Category.findAll();
    res.render('add-coffee', { countries, categories });
  } catch (error) {
    console.error("Erreur lors de la récupération des pays/catégories :", error);
    res.status(500).send("Erreur serveur");
  }
});

// Route pour traiter l'ajout d'un café
router.post('/', async (req, res) => {
  try {
    const { name, description, reference, price_per_kg, country_id, categories } = req.body;
    const coffee = await Coffee.create({ name, description, reference, price_per_kg, country_id });
    if (categories) {
      await coffee.setCategories(categories);
    }
    res.redirect('/coffees');
  } catch (error) {
    console.error("Erreur lors de l'ajout du café :", error);
    res.status(500).send("Erreur serveur");
  }
});


module.exports = router;



