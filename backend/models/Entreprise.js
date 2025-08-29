const { DataTypes } = require('sequelize');
const db = require('../config/database'); // Assure-toi que ta config Sequelize est correcte

// Définition du modèle Entreprise
const Entreprise = db.define('Entreprise', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nom: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    adresse: {
        type: DataTypes.STRING,
        allowNull: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'entreprises',
    timestamps: true
});

module.exports = Entreprise;
