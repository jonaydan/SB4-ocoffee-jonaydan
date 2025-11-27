const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('ocoffee_db', 'ocoffee_user', 'ocoffee123', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

const Country = require('./country');
const Coffee = require('./coffee');
const Category = require('./category');
const CoffeeCategory = require('./coffee_category');

// Relation entre Coffee et Country (N:1)
Country.hasMany(Coffee, { foreignKey: 'country_id' });
Coffee.belongsTo(Country, { foreignKey: 'country_id' });

// Relation N:M entre Coffee et Category
Coffee.belongsToMany(Category, { through: CoffeeCategory, foreignKey: 'coffee_id', otherKey: 'category_id' });
Category.belongsToMany(Coffee, { through: CoffeeCategory, foreignKey: 'category_id', otherKey: 'coffee_id' });

module.exports = {
  Country,
  Coffee,
  Category,
  CoffeeCategory,
  sequelize
};
