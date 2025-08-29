// app.js
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const cors = require('cors');

// Charger les variables d'environnement (.env)
dotenv.config();

// Initialiser Express
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import des modèles et sequelize
const {
  sequelize,
  Utilisateur,
  Dechet,
  PointDepot,
  PointDepotDechet,
  Declaration,
  DeclarationDechetNonTransforme,
  Collecte,
  Inventaire,
  Notification,
  Rapport,
  Transaction,
  TransformationDechet
} = require('./models');

// Synchroniser toutes les tables
sequelize.sync({ alter: true }) // alter: true = met à jour les tables sans perdre les données
  .then(() => console.log('✅ Base de données synchronisée avec Sequelize'))
  .catch(err => console.error('❌ Erreur lors de la synchronisation :', err));

// Import des routes
const authRoutes = require('./routes/auth.route');
const utilisateurRoutes = require('./routes/utilisateur.route');
const entrepriseRoutes = require('./routes/entreprise.route');
const departementRoutes = require('./routes/departement.route');
const pointDepotRoutes = require('./routes/pointDepot.route');
const pointDepotDechetRoutes = require('./routes/pointDepotDechet.route');
const dechetRoutes = require('./routes/dechet.route');
const declarationRoutes = require('./routes/declaration.route');
const rapportRoutes = require('./routes/rapport.route');
const notificationRoutes = require('./routes/notification.route');
const inventaireRoutes = require('./routes/inventaire.route');
const transactionRoutes = require('./routes/transaction.route');
const collecteRoutes = require('./routes/collecte.route')

// Utilisation des routes
app.use('/api/auth', authRoutes);
app.use('/api/utilisateurs', utilisateurRoutes);
app.use('/api/entreprises', entrepriseRoutes);
app.use('/api/departements', departementRoutes);
app.use('/api/points-depot', pointDepotRoutes);
app.use('/api/points-depot-dechets', pointDepotDechetRoutes);
app.use('/api/dechets', dechetRoutes);
app.use('/api/declarations', declarationRoutes);
app.use('/api/rapports', rapportRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/inventaires', inventaireRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/collectes', collecteRoutes);

// Route test 
app.get('/', (req, res) => {
    res.send('Bienvenue sur l’API de gestion du recyclage 🚀');
});

// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Serveur démarré sur http://0.0.0.0:${PORT}`);
});