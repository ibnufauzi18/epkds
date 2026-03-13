const express = require('express');
const router = express.Router();
const multer = require('multer');
const kpiController = require('../controllers/kpi.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

// Set up multer for memory storage
const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
            file.originalname.endsWith('.xlsx')) {
            cb(null, true);
        } else {
            cb(new Error('Only .xlsx files are allowed!'), false);
        }
    }
});

router.post('/upload', authenticateToken, upload.single('file'), kpiController.uploadKpi);
router.get('/summary', authenticateToken, kpiController.getSummary);
router.get('/employee/:id', authenticateToken, kpiController.getEmployeeKpi);
router.get('/employee/:id/trends', authenticateToken, kpiController.getHistoricalTrends);
router.get('/dashboard-stats', authenticateToken, kpiController.getDashboardStats);

module.exports = router;
