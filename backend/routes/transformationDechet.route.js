// routes/transformationDechet.route.js

const express = require('express');
const router = express.Router();
const transformationController = require('../controllers/transformationDechet.controller');

router.post('/', transformationController.createTransformation);
router.get('/', transformationController.getAllTransformations);
router.delete('/:id', transformationController.deleteTransformation);

module.exports = router;
