const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Caracteristique = sequelize.define('Caracteristique', {
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Caracteristique;
