const express = require('express');
const router = express.Router();
const aiPredictionController = require('../controllers/aiPrediction.controller');
const { authenticateToken, isAdmin, isEmployee } = require('../middleware/auth.middleware');

// Manager/SuperAdmin fetches list of high-risk employees
router.get('/at-risk', authenticateToken, isAdmin, aiPredictionController.getAtRiskEmployees);

// Employee (or Manager) fetches a specific employee's prediction and feedback
router.get('/employee/:id', authenticateToken, isEmployee, aiPredictionController.getEmployeePrediction);

module.exports = router;
