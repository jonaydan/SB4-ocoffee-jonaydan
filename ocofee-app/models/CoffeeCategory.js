const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CoffeeCategory = sequelize.define('CoffeeCategory', {
  coffee_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'coffee',
      key: 'id'
    }
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'category',
      key: 'id'
    }
  }
}, {
  tableName: 'coffee_category',
  timestamps: false
});

module.exports = CoffeeCategory;
