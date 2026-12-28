const { Sequelize, DataTypes } = require('sequelize');

// Les identifiants de connexion ne doivent pas être écrits en dur dans le code :
// on les lit dans l'environnement, avec des valeurs de repli pour le développement local.
const sequelize = new Sequelize(
  process.env.DB_NAME || 'ocoffee_db',
  process.env.DB_USER || 'ocoffee_user',
  process.env.DB_PASSWORD || 'ocoffee123',
  {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: false
  }
);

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
