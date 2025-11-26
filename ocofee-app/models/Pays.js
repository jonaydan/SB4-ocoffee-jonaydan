const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pays = sequelize.define('Pays', {
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'Pays',
  timestamps: false
});

module.exports = Pays;
