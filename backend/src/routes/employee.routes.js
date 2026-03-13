const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employee.controller');
const { authenticateToken, isAdmin, isSuperAdmin, isManagerOrAbove } = require('../middleware/auth.middleware');

router.get('/org-chart', authenticateToken, employeeController.getOrgChart);
router.get('/', authenticateToken, employeeController.getAllEmployees);
router.get('/:id', authenticateToken, employeeController.getEmployeeById);
router.post('/', authenticateToken, isAdmin, employeeController.createEmployee);
router.put('/:id', authenticateToken, isAdmin, employeeController.updateEmployee);
router.delete('/:id', authenticateToken, isManagerOrAbove, employeeController.deleteEmployee);

module.exports = router;
