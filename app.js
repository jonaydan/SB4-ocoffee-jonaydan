const express = require('express');
const path = require('path');
const app = express();

// Configuration de base
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware pour servir les fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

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
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Serveur démarré sur http://0.0.0.0:${PORT}`);
});
