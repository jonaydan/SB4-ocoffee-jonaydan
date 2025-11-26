const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('ocoffee_db', 'ton_utilisateur', 'ton_mot_de_passe', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;
