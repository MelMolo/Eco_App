const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PointDepot = sequelize.define('PointDepot', {
  id_point_depot: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  adresse: {
    type: DataTypes.STRING,
    allowNull: false
  },
  capacite_max: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8), // précision adaptée pour coordonnées GPS
    allowNull: false
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8), // longitude peut avoir plus de chiffres avant la virgule
    allowNull: false
  }
}, {
  tableName: 'points_depot',
  timestamps: true
});

module.exports = PointDepot;
