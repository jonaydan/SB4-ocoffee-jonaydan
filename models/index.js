const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('ocoffee_db', 'ocoffee_user', 'ocoffee123', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

// Définir les modèles directement ici
const Country = sequelize.define('Country', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
}, {
  tableName: 'country',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

const Category = sequelize.define('Category', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
}, {
  tableName: 'category',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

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
  price_per_kg: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  available: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'coffee',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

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

// Relations
Country.hasMany(Coffee, { foreignKey: 'country_id' });
Coffee.belongsTo(Country, { foreignKey: 'country_id' });
Coffee.belongsToMany(Category, { through: CoffeeCategory, foreignKey: 'coffee_id' });
Category.belongsToMany(Coffee, { through: CoffeeCategory, foreignKey: 'category_id' });

module.exports = {
  Country,
  Category,
  Coffee,
  CoffeeCategory,
  sequelize
};
