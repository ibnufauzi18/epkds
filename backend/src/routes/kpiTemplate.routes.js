const express = require('express');
const router = express.Router();
const kpiTemplateController = require('../controllers/kpiTemplate.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

router.get('/role/:roleId', authenticateToken, kpiTemplateController.getTemplatesByRole);
router.post('/role/:roleId', authenticateToken, kpiTemplateController.saveRoleTemplates);

module.exports = router;
