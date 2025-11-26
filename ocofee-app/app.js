const express = require('express');
const app = express();
const bodyParser = require('body-parser');

// Configurer EJS comme moteur de template
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware pour parser les requêtes POST
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const cafesRouter = require('./routes/cafes');
app.use('/cafes', cafesRouter);

// Démarrer le serveur
app.listen(3001, () => {
  console.log('Serveur démarré sur http://localhost:3001');
});
