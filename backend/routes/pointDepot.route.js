// routes/pointDepot.route.js

const express = require('express');
const router = express.Router();
const pointDepotController = require('../controllers/pointDepot.controller');

router.post('/', pointDepotController.createPointDepot);
router.get('/', pointDepotController.getAllPointDepot);
router.get('/:id', pointDepotController.getPointDepotById);
router.put('/:id', pointDepotController.updatePointDepot);
router.delete('/:id', pointDepotController.deletePointDepot);

module.exports = router;
