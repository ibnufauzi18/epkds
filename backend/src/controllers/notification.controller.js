const prisma = require('../utils/db');

const getNotifications = async (req, res) => {
    try {
        const { userId } = req.params;
        const notifications = await prisma.notification.findMany({
            where: { user_id: parseInt(userId) },
            orderBy: { created_at: 'desc' },
            take: 20
        });

        const unreadCount = await prisma.notification.count({
            where: { user_id: parseInt(userId), is_read: false }
        });

        res.json({ notifications, unreadCount });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch notifications' });
    }
};

const markAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await prisma.notification.update({
            where: { id: parseInt(id) },
            data: { is_read: true }
        });
        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to mark notification as read' });
    }
};

const createNotification = async (user_id, title, message) => {
    return await prisma.notification.create({
        data: {
            user_id: parseInt(user_id),
            title,
            message
        }
    });
}

module.exports = {
    getNotifications,
    markAsRead,
    createNotification
};
