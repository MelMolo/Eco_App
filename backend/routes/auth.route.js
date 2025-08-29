// routes/auth.route.js

const express = require('express');
const router = express.Router();

// Import du contrôleur d'authentification
const authController = require('../controllers/auth.controller');

// Import du middleware verifyToken
const verifyToken = require('../middlewares/verifyToken'); // corrige l'import

// ----------------------- ROUTES -----------------------

// 1️⃣ Inscription d’un utilisateur (admin ou nouveau membre)
router.post('/signup', authController.signup);

// 2️⃣ Connexion d’un utilisateur
router.post('/login', authController.login);

// 3️⃣ Changement de mot de passe (nécessite d'être connecté)
router.put('/:userId/change-password', verifyToken, authController.changePassword);

// 4️⃣ Création d’un utilisateur par l’admin ou gestionnaire (nécessite d'être connecté)
router.post('/create-user', verifyToken, authController.createUser);

// ----------------------- EXPORT -----------------------
module.exports = router;
