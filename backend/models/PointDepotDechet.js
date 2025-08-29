const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PointDepotDechet = sequelize.define('PointDepotDechet', {
  id_point_depot_dechet: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_point_depot: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_dechet: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantite_actuelle: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  seuil_alert: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  tableName: 'points_depot_dechet',
  timestamps: true
});

module.exports = PointDepotDechet;
