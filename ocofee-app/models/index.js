const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('ocoffee_db', 'ocoffee_user', 'ocoffee123', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

const Pays = require('./Pays');
const Caracteristique = require('./Caracteristique');
const Cafe = require('./Cafe');
const CafeCaracteristique = require('./CafeCaracteristique');

// Relation entre Café et Pays (1:N)
Pays.hasMany(Cafe, { foreignKey: 'id_pays' });
Cafe.belongsTo(Pays, { foreignKey: 'id_pays' });

// Relation N:M entre Café et Caractéristique
Cafe.belongsToMany(Caracteristique, { through: CafeCaracteristique, foreignKey: 'id_cafe' });
Caracteristique.belongsToMany(Cafe, { through: CafeCaracteristique, foreignKey: 'id_caracteristique' });

module.exports = {
  Pays,
  Caracteristique,
  Cafe,
  CafeCaracteristique,
  sequelize
};
