// routes/collecte.route.js

const express = require('express');
const router = express.Router();
const collecteController = require('../controllers/collecte.controller');

// Routes statiques (doivent être avant les routes dynamiques)
router.get("/effectuees", collecteController.getCollectesEffectuees);
router.get("/attente", collecteController.getCollectesEnAttente);

// Routes CRUD
router.post('/', collecteController.createCollecte);
router.get('/', collecteController.getAllCollectes);
router.put('/:id', collecteController.updateCollecte);
router.delete('/:id', collecteController.deleteCollecte);

module.exports = router;
