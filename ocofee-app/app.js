const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send("Test : le serveur fonctionne !");
});

app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3001");
});
// Synchronisation des modèles avec la base de données
const sequelize = require('./config/database');
const models = require('./models');

sequelize.sync({ force: false }) // Utilise `force: true` pour réinitialiser la base
  .then(() => console.log('Base de données synchronisée'))
  .catch(err => console.error('Erreur de synchronisation:', err));
const cafesRouter = require('./routes/cafes');
app.use('/cafes', cafesRouter);
