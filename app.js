const express = require('express');
const path = require('path');
const app = express();

// Configurer EJS comme moteur de template
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir les fichiers statiques (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware pour parser les requêtes POST
app.use(express.urlencoded({ extended: true }));

// Routes
const coffeesRouter = require('./routes/coffees');
app.use('/coffees', coffeesRouter);

// Route pour la page d'accueil
app.get('/', (req, res) => {
  res.redirect('/coffees');
});

// Démarrer le serveur
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

