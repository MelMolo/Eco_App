const express = require('express');
const router = express.Router();
const DepartementController = require('../controllers/departement.controller');

// Créer un département
router.post('/', DepartementController.createDepartement);

// Récupérer tous les départements
router.get('/', DepartementController.getAllDepartements);

// Récupérer un département par id
router.get('/:id', DepartementController.getDepartementById);

// Mettre à jour un département
router.put('/:id', DepartementController.updateDepartement);

// Supprimer un département
router.delete('/:id', DepartementController.deleteDepartement);

module.exports = router;
