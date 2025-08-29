const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Inventaire = sequelize.define('Inventaire', {
  id_inventaire: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_gestionnaire_entreprise: {
    type: DataTypes.UUID,
    allowNull: false
  },
  id_dechet: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantite: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  date_derniere_maj: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'inventaires',
  timestamps: true
});

module.exports = Inventaire;
