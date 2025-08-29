const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TransformationDechet = sequelize.define('TransformationDechet', {
  id_transformation: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_departement_recyclage: {
    type: DataTypes.UUID,
    allowNull: false
  },
  id_dechet_avant: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_dechet_apres: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantite: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  date_transformation: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'transformations_dechet',
  timestamps: true
});

module.exports = TransformationDechet;
