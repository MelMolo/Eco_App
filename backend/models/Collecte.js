const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Collecte = sequelize.define('Collecte', {
  id_collecte: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_declaration: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_gestionnaire_entreprise: {
    type: DataTypes.UUID,
    allowNull: false
  },
  id_collecteur: {
    type: DataTypes.UUID,
    allowNull: false
  },
  date_collecte: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  statut: {               // ← Nouveau champ
    type: DataTypes.ENUM("en_attente", "effectuee"),
    defaultValue: "en_attente"
  }
}, {
  tableName: 'collectes',
  timestamps: true
});

module.exports = Collecte;
