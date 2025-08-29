const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Transaction = sequelize.define('Transaction', {
  id_transaction: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_gestionnaire_entreprise: {
    type: DataTypes.UUID,
    allowNull: false
  },
  id_entreprise_acheteuse: {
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
  montant: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  tableName: 'transactions',
  timestamps: true
});

module.exports = Transaction;
