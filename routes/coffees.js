const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { Coffee, Country, Category } = require('../models');

// Configuration de multer pour gérer les uploads d'images
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/images/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

// Route pour afficher la liste des cafés
router.get('/', async (req, res) => {
  try {
    const coffees = await Coffee.findAll({ include: [Country, Category] });
    res.render('coffees/index', { coffees });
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

// Route pour ajouter un café
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, description, reference, price_per_kg, country_id, categories } = req.body;

    if (!name || !description || !reference || !price_per_kg || !country_id) {
      return res.status(400).send("Tous les champs obligatoires ne sont pas remplis.");
    }

    const coffee = await Coffee.create({
      name,
      description,
      reference,
      price_per_kg,
      country_id,
      available: true,
      image: req.file ? reference + path.extname(req.file.originalname) : null
    });

    if (req.file) {
      const oldPath = path.join(__dirname, '../public/images/', req.file.filename);
      const newPath = path.join(__dirname, '../public/images/', reference + path.extname(req.file.originalname));
      fs.renameSync(oldPath, newPath);
    }

    if (categories && categories.length > 0) {
      await coffee.setCategories(categories);
    }

    res.redirect('/coffees');
  } catch (error) {
    console.error("Erreur lors de l'ajout du café :", error);
    res.status(500).send("Erreur serveur : " + error.message);
  }
});

// Route pour afficher le formulaire de modification d'un café
router.get('/:id/edit', async (req, res) => {
  try {
    const coffee = await Coffee.findByPk(req.params.id, { include: [Country, Category] });
    const countries = await Country.findAll();
    const categories = await Category.findAll();
    res.render('edit-coffee', { coffee, countries, categories });
  } catch (error) {
    console.error("Erreur lors de la récupération du café :", error);
    res.status(500).send("Erreur serveur");
  }
});

// Route pour modifier un café
router.post('/:id/edit', upload.single('image'), async (req, res) => {
  try {
    const { name, description, reference, price_per_kg, country_id, categories } = req.body;
    const coffee = await Coffee.findByPk(req.params.id);

    await coffee.update({
      name,
      description,
      reference,
      price_per_kg,
      country_id,
      image: req.file ? reference + path.extname(req.file.originalname) : coffee.image
    });

    if (req.file) {
      const oldImagePath = path.join(__dirname, '../public/images/', coffee.image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
      const newImagePath = path.join(__dirname, '../public/images/', reference + path.extname(req.file.originalname));
      fs.renameSync(req.file.path, newImagePath);
    }

    if (categories && categories.length > 0) {
      await coffee.setCategories(categories);
    }

    res.redirect('/coffees');
  } catch (error) {
    console.error("Erreur lors de la modification du café :", error);
    res.status(500).send("Erreur serveur : " + error.message);
  }
});

// Route pour supprimer un café
router.post('/:id/delete', async (req, res) => {
  try {
    const coffee = await Coffee.findByPk(req.params.id);
    if (!coffee) {
      return res.status(404).send("Café non trouvé.");
    }

    await coffee.setCategories([]);

    if (coffee.image) {
      const imagePath = path.join(__dirname, '../public/images/', coffee.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    router.get('/', async (req, res) => {
  try {
    // Récupère tous les cafés avec leurs pays et catégories associés
    const coffees = await Coffee.findAll({ include: [Country, Category] });
    // Affiche la vue avec la liste des cafés
    res.render('coffees/index', { coffees });
  } catch (error) {
    console.error("Erreur lors de la récupération des cafés :", error);
    res.status(500).send("Erreur serveur");
  }
});


    await coffee.destroy();
    res.redirect('/coffees');
  } catch (error) {
    console.error("Erreur lors de la suppression du café :", error);
    res.status(500).send("Erreur serveur : " + error.message);
  }
});

module.exports = router;




