// routes/dechet.route.js

const express = require('express');
const router = express.Router();
const dechetController = require('../controllers/dechet.controller');

router.post('/', dechetController.createDechet);
router.get('/', dechetController.getAllDechets);
router.get("/recus", dechetController.getDechetsRecus);
router.get("/non-recycles", dechetController.getDechetsNonRecycles);
router.get('/:id', dechetController.getDechetById);
router.put('/:id', dechetController.updateDechet);
router.delete('/:id', dechetController.deleteDechet);



module.exports = router;
