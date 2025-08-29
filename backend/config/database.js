// config/database.js

const { Sequelize } = require('sequelize'); // Importe la classe Sequelize
require('dotenv').config(); // Pour charger les variables d'environnement

// Créez l'instance de Sequelize
// Utilisez les variables d'environnement pour la connexion
const sequelize = new Sequelize(
  process.env.DB_NAME,       // Nom de votre base de données
  process.env.DB_USER,       // Nom d'utilisateur de la base de données
  process.env.DB_PASSWORD,   // Mot de passe de la base de données
  {
    host: process.env.DB_HOST, // Hôte de la base de données (ex: 'localhost')
    dialect: 'postgres',     // Le type de base de données que vous utilisez (par exemple, 'postgres', 'mysql', 'sqlite')
    logging: false           // 'true' pour voir les requêtes SQL dans la console, 'false' pour les désactiver
  }
);

// Fonction pour tester la connexion à la base de données
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('🚀 Connexion à la base de données établie avec succès !');
  } catch (error) {
    console.error('❌ Échec de la connexion à la base de données :', error.message);
    process.exit(1); // Quitte l'application si la connexion à la DB échoue
  }
};

// --- C'est la ligne CLÉ corrigée ---
// Exportez UNIQUEMENT l'instance de sequelize par défaut
module.exports = sequelize; // Exportation directe de l'instance sequelize

// Attachez la fonction connectDB à l'instance sequelize pour une utilisation facile dans app.js
sequelize.connectDB = connectDB;