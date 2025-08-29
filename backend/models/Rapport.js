const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Rapport = sequelize.define('Rapport', {
  id_rapport: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_generateur: {
    type: DataTypes.UUID,
    allowNull: false
  },
  date_creation: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  contenu: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  tableName: 'rapports',
  timestamps: true
});

module.exports = Rapport;
