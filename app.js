const express = require('express');
const app = express();
const path = require('path');

// Configuration de base
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Middleware pour parser les données de formulaire
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
const coffeeRoutes = require('./routes/coffees');
app.use('/coffees', coffeeRoutes);

// Route pour la page d'accueil
app.get('/', (req, res) => {
  res.render('index');
});

// Démarrer le serveur
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
