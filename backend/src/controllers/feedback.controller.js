const prisma = require('../utils/db');

const requestFeedback = async (req, res) => {
    try {
        const { reviewer_id, reviewee_id, period } = req.body;

        const feedback = await prisma.feedback.create({
            data: {
                reviewer_id: parseInt(reviewer_id),
                reviewee_id: parseInt(reviewee_id),
                period,
                status: 'PENDING'
            }
        });

        res.status(201).json(feedback);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to request feedback' });
    }
};

const submitFeedback = async (req, res) => {
    try {
        const { id } = req.params;
        const { feedback_text, rating } = req.body;

        const updated = await prisma.feedback.update({
            where: { id: parseInt(id) },
            data: {
                feedback_text,
                rating: parseInt(rating),
                status: 'SUBMITTED'
            }
        });

        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to submit feedback' });
    }
};

const getPendingFeedback = async (req, res) => {
    try {
        const { reviewerId } = req.params;
        const feedbacks = await prisma.feedback.findMany({
            where: {
                reviewer_id: parseInt(reviewerId),
                status: 'PENDING'
            },
            include: {
                reviewee: { select: { name: true, role: true } }
            }
        });
        res.json(feedbacks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch pending feedback' });
    }
};

module.exports = {
    requestFeedback,
    submitFeedback,
    getPendingFeedback
};
