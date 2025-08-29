// routes/rapport.route.js

const express = require('express');
const router = express.Router();
const rapportController = require('../controllers/rapport.controller');

router.post('/', rapportController.createRapport);
router.get('/', rapportController.getAllRapports);
router.delete('/:id', rapportController.deleteRapport);

module.exports = router;
