const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DeclarationDechetNonTransforme = sequelize.define('DeclarationDechetNonTransforme', {
  id_dechet_non_transforme: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_utilisateur: {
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
  date_signalement: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'dechets_non_transformes',
  timestamps: true
});

module.exports = DeclarationDechetNonTransforme;
