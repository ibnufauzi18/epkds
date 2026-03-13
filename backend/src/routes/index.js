const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.routes');
const roleRoutes = require('./role.routes');
const levelRoutes = require('./level.routes');
const employeeRoutes = require('./employee.routes');
const kpiTemplateRoutes = require('./kpiTemplate.routes');
const kpiRoutes = require('./kpi.routes');
const kpiApprovalRoutes = require('./kpiApproval.routes');
const aiPredictionRoutes = require('./aiPrediction.routes');
const goalRoutes = require('./goal.routes');
const feedbackRoutes = require('./feedback.routes');
const notificationRoutes = require('./notification.routes');
const userRoutes = require('./user.routes');

router.use('/auth', authRoutes);
router.use('/roles', roleRoutes);
router.use('/levels', levelRoutes);
router.use('/employees', employeeRoutes);
router.use('/kpi-templates', kpiTemplateRoutes);
router.use('/kpi', kpiRoutes);
router.use('/approvals', kpiApprovalRoutes);
router.use('/predictions', aiPredictionRoutes);
router.use('/goals', goalRoutes);
router.use('/feedback', feedbackRoutes);
router.use('/notifications', notificationRoutes);
router.use('/users', userRoutes);

module.exports = router;
