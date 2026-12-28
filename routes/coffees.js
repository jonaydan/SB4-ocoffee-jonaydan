const express = require('express');
const router = express.Router();
const { Coffee } = require('../models');

// Route pour afficher tous les cafés
router.get('/', async (req, res) => {
  try {
    const coffees = await Coffee.findAll();
    res.render('coffees/index', { coffees });
  } catch (error) {
    console.error("Erreur lors de la récupération des cafés :", error);
    res.status(500).send("Erreur serveur");
  }
});

// Route pour afficher le formulaire d'édition d'un café
// Le modèle de vue est `views/edit-coffee.ejs` : on corrigeait avant un fichier
// inexistant (`coffees/edit`), ce qui provoquait une erreur 500 à l'ouverture.
router.get('/:id/edit', async (req, res) => {
  try {
    const coffee = await Coffee.findByPk(req.params.id);
    if (!coffee) {
      return res.status(404).send("Café non trouvé");
    }
    res.render('edit-coffee', { coffee });
  } catch (error) {
    console.error("Erreur lors de la récupération du café :", error);
    res.status(500).send("Erreur serveur");
  }
});

module.exports = router;
