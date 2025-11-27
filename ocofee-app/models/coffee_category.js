const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Coffee = require('./coffee');
const Category = require('./category');

const CoffeeCategory = sequelize.define('CoffeeCategory', {
  coffee_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Coffee,
      key: 'id'
    }
  },
  category_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Category,
      key: 'id'
    }
  }
}, {
  tableName: 'coffee_category',
  timestamps: false
});

module.exports = CoffeeCategory;
