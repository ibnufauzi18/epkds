const express = require('express');
const router = express.Router();
const levelController = require('../controllers/level.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

router.get('/', authenticateToken, levelController.getAllLevels);
router.post('/', authenticateToken, levelController.createLevel);
router.put('/:id', authenticateToken, levelController.updateLevel);
router.delete('/:id', authenticateToken, levelController.deleteLevel);

module.exports = router;
