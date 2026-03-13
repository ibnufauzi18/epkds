const express = require('express');
const router = express.Router();
const kpiApprovalController = require('../controllers/kpiApproval.controller');
const { authenticateToken, isEmployee, isAdmin } = require('../middleware/auth.middleware');

// Employee submits a KPI record for review
router.post('/:id/submit', authenticateToken, isEmployee, kpiApprovalController.submitKPi);

// Supervisor fetches their pending approvals
router.get('/pending', authenticateToken, isAdmin, kpiApprovalController.getPendingApprovals);

// Supervisor approves/rejects a KPI
router.post('/:id/review', authenticateToken, isAdmin, kpiApprovalController.reviewKpi);

module.exports = router;
