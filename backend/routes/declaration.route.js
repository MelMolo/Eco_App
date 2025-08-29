// routes/declaration.route.js

const express = require('express');
const router = express.Router();
const declarationController = require('../controllers/declaration.controller');

router.post('/', declarationController.createDeclaration);
router.get('/', declarationController.getAllDeclarations);
router.put('/:id', declarationController.updateDeclaration);
router.delete('/:id', declarationController.deleteDeclaration);

module.exports = router;
