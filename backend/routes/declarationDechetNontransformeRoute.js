// routes/declarationDechetNonTransforme.route.js

const express = require('express');
const router = express.Router();
const declarationNonTransformeController = require('../controllers/declarationDechetNonTransforme.controller');

router.post('/', declarationNonTransformeController.createDeclarationNonTransforme);
router.get('/', declarationNonTransformeController.getAllDeclarationsNonTransforme);
router.put('/:id', declarationNonTransformeController.updateDeclarationNonTransforme);
router.delete('/:id', declarationNonTransformeController.deleteDeclarationNonTransforme);

module.exports = router;
