const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Declaration = sequelize.define('Declaration', {
  id_declaration: {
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
  date_declaration: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'declarations',
  timestamps: true
});

module.exports = Declaration;
