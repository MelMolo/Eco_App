// routes/notification.route.js

const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');

router.post('/', notificationController.createNotification);
router.get('/', notificationController.getAllNotifications);
router.delete('/:id', notificationController.deleteNotification);

module.exports = router;
