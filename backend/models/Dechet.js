const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Dechet = sequelize.define('Dechet', {
  id_dechet: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  recyclable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
   status: {
    type: DataTypes.ENUM("recu", "non-recycle", "recycle"),
    allowNull: false
  }
}, {
  tableName: 'dechets',
  timestamps: true
});

module.exports = Dechet;