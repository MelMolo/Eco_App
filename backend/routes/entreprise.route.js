const express = require('express');
const router = express.Router();
const EntrepriseController = require('../controllers/entreprise.controller');

// Créer une entreprise
router.post('/signup', EntrepriseController.signup);

router.post('/login', EntrepriseController.login);


// Récupérer toutes les entreprises
router.get('/', EntrepriseController.getAllEntreprises);

// Récupérer une entreprise par id
router.get('/:id', EntrepriseController.getEntrepriseById);

// Mettre à jour une entreprise
router.put('/:id', EntrepriseController.updateEntreprise);
router.put('/:id', EntrepriseController.changePassword);


// Supprimer une entreprise
router.delete('/:id', EntrepriseController.deleteEntreprise);

module.exports = router;
