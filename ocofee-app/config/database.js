const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('ocoffee_db', 'ocoffee_user', 'ocoffee123', {
  host: 'localhost',
  dialect: 'mysql',
  logging: console.log // Ajoute cette ligne pour voir les requêtes SQL exécutées

});

module.exports = sequelize;
