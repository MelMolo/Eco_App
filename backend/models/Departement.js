const { DataTypes } = require('sequelize');
const db = require('../config/database');

const Departement = db.define('Departement', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nom: {
        type: DataTypes.STRING,
        allowNull: false
    },
    entrepriseId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'departements',
    timestamps: true
});

module.exports = Departement;
