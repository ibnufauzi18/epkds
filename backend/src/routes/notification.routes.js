const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');

router.get('/:userId', notificationController.getNotifications);
router.patch('/:id/read', notificationController.markAsRead);

module.exports = router;
