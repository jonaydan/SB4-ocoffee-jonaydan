const express = require('express');
const app = express();
const bodyParser = require('body-parser');

// Configurer EJS comme moteur de template
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware pour parser les requêtes POST
app.use(bodyParser.urlencoded({ extended: true }));

// Route d'accueil
app.get('/', (req, res) => {
  res.send("Bienvenue sur O'Coffee !");
});

// Routes
const cafesRouter = require('./routes/cafes');
app.use('/cafes', cafesRouter);

// Synchronisation des modèles avec la base de données
const { sequelize } = require('./models');
sequelize.sync({ force: true })
  .then(() => {
    console.log('Base de données synchronisée');
    app.listen(3001, () => {
      console.log('Serveur démarré sur http://localhost:3001');
    });
  })
  .catch(err => {
    console.error('Erreur de synchronisation:', err);
  });
