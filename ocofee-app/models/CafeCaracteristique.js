const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Cafe = require('./Cafe');
const Caracteristique = require('./Caracteristique');

const CafeCaracteristique = sequelize.define('CafeCaracteristique', {
  coffee_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Cafe,
      key: 'id'
    }
  },
  caracteristique_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Caracteristique,
      key: 'id'
    }
  }
}, {
  tableName: 'coffee_caracteristique',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = CafeCaracteristique;
