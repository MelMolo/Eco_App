// routes/pointDepotDechet.route.js

const express = require('express');
const router = express.Router();
const pointDepotDechetController = require('../controllers/pointDepotDechet.controller');

router.post('/', pointDepotDechetController.createPointDepotDechet);
router.get('/', pointDepotDechetController.getAllPointDepotDechet);
router.put('/:id', pointDepotDechetController.updatePointDepotDechet);
router.delete('/:id', pointDepotDechetController.deletePointDepotDechet);

module.exports = router;
