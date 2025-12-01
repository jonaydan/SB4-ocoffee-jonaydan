const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize('ocoffee_db', 'ocoffee_user', 'ocoffee123', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

// Définition du modèle Coffee
const Coffee = sequelize.define('Coffee', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  reference: {
    type: DataTypes.CHAR(9),
    allowNull: false,
    unique: true
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true
  },
  price_per_kg: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  available: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  country_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'coffee',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = {
  Coffee,
  sequelize
};
