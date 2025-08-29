const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Notification = sequelize.define('Notification', {
  id_notification: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_expediteur: {
    type: DataTypes.UUID,
    allowNull: false
  },
  id_destinataire: {
    type: DataTypes.UUID,
    allowNull: false
  },
  message: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lu: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'notifications',
  timestamps: true
});

module.exports = Notification;
