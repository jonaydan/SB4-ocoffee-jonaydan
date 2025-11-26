const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Caracteristique = sequelize.define('Caracteristique', {
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'Caracteristiques',
  timestamps: false
});

module.exports = Caracteristique;
