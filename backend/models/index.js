// models/index.js
const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// ===============================
// Initialisation des modèles
// ===============================
const Utilisateur = require("./Utilisateur");
const Dechet = require("./Dechet");
const PointDepot = require("./PointDepot");
const PointDepotDechet = require("./PointDepotDechet");
const Declaration = require("./Declaration");
const DeclarationDechetNonTransforme = require("./DeclarationDechetNonTransforme");
const Collecte = require("./Collecte");
const Inventaire = require("./Inventaire");
const Notification = require("./Notification");
const Rapport = require("./Rapport");
const Transaction = require("./Transaction");
const TransformationDechet = require("./TransformationDechet");
const Entreprise = require("./Entreprise");
const Departement = require("./Departement");

// ===============================
// Définition des associations
// ===============================

// 🔹 Utilisateur - Déclaration
Utilisateur.hasMany(Declaration, { foreignKey: "id_utilisateur", as: "declarations" });
Declaration.belongsTo(Utilisateur, { foreignKey: "id_utilisateur", as: "utilisateur" });

// 🔹 Utilisateur - Notification (expéditeur et destinataire)
Utilisateur.hasMany(Notification, { foreignKey: "id_expediteur", as: "notificationsEnvoyees" });
Utilisateur.hasMany(Notification, { foreignKey: "id_destinataire", as: "notificationsRecues" });
Notification.belongsTo(Utilisateur, { foreignKey: "id_expediteur", as: "expediteur" });
Notification.belongsTo(Utilisateur, { foreignKey: "id_destinataire", as: "destinataire" });

// 🔹 Utilisateur - Transaction
Utilisateur.hasMany(Transaction, { foreignKey: "id_utilisateur", as: "transactions" });
Transaction.belongsTo(Utilisateur, { foreignKey: "id_utilisateur", as: "utilisateur" });

// 🔹 Utilisateur - Rapport
Utilisateur.hasMany(Rapport, { foreignKey: "id_utilisateur", as: "rapports" });
Rapport.belongsTo(Utilisateur, { foreignKey: "id_utilisateur", as: "utilisateur" });

// 🔹 Entreprise - Departement (Une entreprise a plusieurs départements)
Entreprise.hasMany(Departement, { foreignKey: "entrepriseId", as: "departements" });
Departement.belongsTo(Entreprise, { foreignKey: "entrepriseId", as: "entreprise" });

// 🔹 PointDepot - Dechet (Many-to-Many via PointDepotDechet)
PointDepot.belongsToMany(Dechet, { through: PointDepotDechet, foreignKey: "id_point_depot", as: "dechets" });
Dechet.belongsToMany(PointDepot, { through: PointDepotDechet, foreignKey: "id_dechet", as: "pointsDepot" });

// 🔹 Declaration - Dechet (Many-to-Many)
Declaration.belongsToMany(Dechet, { through: "Declaration_Dechet", foreignKey: "id_declaration", as: "dechets" });
Dechet.belongsToMany(Declaration, { through: "Declaration_Dechet", foreignKey: "id_dechet", as: "declarations" });

// 🔹 Declaration - DeclarationDechetNonTransforme
Declaration.hasMany(DeclarationDechetNonTransforme, { foreignKey: "id_declaration", as: "dechetsNonTransformes" });
DeclarationDechetNonTransforme.belongsTo(Declaration, { foreignKey: "id_declaration", as: "declaration" });

// 🔹 Collecte - PointDepot
PointDepot.hasMany(Collecte, { foreignKey: "id_point_depot", as: "collectes" });
Collecte.belongsTo(PointDepot, { foreignKey: "id_point_depot", as: "pointDepot" });

// 🔹 Inventaire - PointDepot
PointDepot.hasMany(Inventaire, { foreignKey: "id_point_depot", as: "inventaires" });
Inventaire.belongsTo(PointDepot, { foreignKey: "id_point_depot", as: "pointDepot" });

// 🔹 TransformationDechet - Dechet
Dechet.hasMany(TransformationDechet, { foreignKey: "id_dechet", as: "transformations" });
TransformationDechet.belongsTo(Dechet, { foreignKey: "id_dechet", as: "dechet" });

// ===============================
// Export des modèles + Sequelize
// ===============================
module.exports = {
  sequelize,
  Sequelize,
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
  TransformationDechet,
  Entreprise,
  Departement,
};