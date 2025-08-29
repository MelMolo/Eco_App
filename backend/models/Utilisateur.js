const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Utilisateur = sequelize.define('Utilisateur', {
  id_utilisateur: {
    type: DataTypes.UUID, // UUID pour assurer unicité globale
    defaultValue: DataTypes.UUIDV4, // Généré automatiquement
    primaryKey: true
  },
  fullName: {
    type: DataTypes.STRING,
    allowNull: false // obligatoire
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true // chaque email doit être unique
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  userType: {
    type: DataTypes.ENUM('gestionnaire', 'collecteur', 'entreprise','responsable','recycleur'),
    allowNull: false
  },
  address: {
    type: DataTypes.STRING,
    allowNull: true
  },
   resetToken: DataTypes.STRING, // token pour réinitialiser mot de passe
  tokenExpiry: DataTypes.DATE,  // date d’expiration du token
}, {
  tableName: 'utilisateurs',
  timestamps: true
});

module.exports = Utilisateur;
