const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticateToken, isManagerOrAbove } = require('../middleware/auth.middleware');

router.delete('/:id', authenticateToken, isManagerOrAbove, userController.deleteUser);
router.get('/', authenticateToken, userController.getAllUsers);

module.exports = router;
