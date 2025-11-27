const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Caracteristique = sequelize.define('Caracteristique', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'caracteristique',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Caracteristique;
