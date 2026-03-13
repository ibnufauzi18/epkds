const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedback.controller');

router.post('/request', feedbackController.requestFeedback);
router.post('/submit/:id', feedbackController.submitFeedback);
router.get('/pending/:reviewerId', feedbackController.getPendingFeedback);

module.exports = router;
