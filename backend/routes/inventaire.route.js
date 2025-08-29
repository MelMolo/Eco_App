// routes/inventaire.route.js

const express = require('express');
const router = express.Router();
const inventaireController = require('../controllers/inventaire.controller');

router.post('/', inventaireController.createInventaire);
router.get('/', inventaireController.getAllInventaires);
router.put('/:id', inventaireController.updateInventaire);
router.delete('/:id', inventaireController.deleteInventaire);

module.exports = router;
