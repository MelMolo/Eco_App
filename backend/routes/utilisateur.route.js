// routes/utilisateur.route.js
const express = require("express");
const router = express.Router();
const utilisateurController = require("../controllers/utilisateur.controller");

// ✅ CRUD pour Utilisateur

// Créer un utilisateur
router.post("/", utilisateurController.createUtilisateur);

// Récupérer tous les utilisateurs
router.get("/", utilisateurController.getAllUtilisateurs);

// Récupérer un utilisateur par ID
router.get("/:id", utilisateurController.getUtilisateurById);

// Mettre à jour un utilisateur
router.put("/:id", utilisateurController.updateUtilisateur);

// Supprimer un utilisateur
router.delete("/:id", utilisateurController.deleteUtilisateur);

// ✅ Route spéciale : définir / changer mot de passe via lien envoyé par email
router.post("/set-password", utilisateurController.setPassword);

router.post("/forgot-password", utilisateurController.forgotPassword);


module.exports = router;
