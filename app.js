const express = require('express');
const app = express();
const bodyParser = require('body-parser');

// Configurer EJS comme moteur de template
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware pour parser les requêtes POST
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const coffeesRouter = require('./routes/coffees');
app.use('/coffees', coffeesRouter); // Assure-toi que cette ligne est présente


// Route pour la page d'accueil
app.get('/', (req, res) => {
  res.redirect('/coffees'); // Redirige vers la liste des cafés
});


// Démarrer le serveur
app.listen(3001, () => {
  console.log('Serveur démarré sur http://localhost:3001');
});


