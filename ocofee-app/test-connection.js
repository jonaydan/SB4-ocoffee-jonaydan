const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('ocoffee_db', 'ocoffee_user', 'ocoffee123', {
  host: 'localhost',
  dialect: 'mysql',
  logging: console.log
});

sequelize.authenticate()
  .then(() => {
    console.log('Connexion à la base de données réussie !');
  })
  .catch(err => {
    console.error('Impossible de se connecter à la base de données:', err);
  });
