const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goal.controller');

router.post('/', goalController.createGoal);
router.get('/employee/:employeeId', goalController.getGoalsByEmployee);
router.patch('/key-result/:id', goalController.updateKeyResult);

module.exports = router;
