const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Cafe = require('./Cafe');
const Caracteristique = require('./Caracteristique');

const CafeCaracteristique = sequelize.define('CafeCaracteristique', {
  id_cafe: {
    type: DataTypes.INTEGER,
    references: {
      model: Cafe,
      key: 'id'
    }
  },
  id_caracteristique: {
    type: DataTypes.INTEGER,
    references: {
      model: Caracteristique,
      key: 'id'
    }
  }
}, {
  tableName: 'CafeCaracteristiques',
  timestamps: false
});

module.exports = CafeCaracteristique;
