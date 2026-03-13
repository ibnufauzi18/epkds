const prisma = require('../utils/db');

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Ensure user belongs to the same department if needed, or allow general deletion.
        // Assuming general deletion for Management here.

        const user = await prisma.user.findUnique({ where: { id: parseInt(id) } });

        if (!user) {
             return res.status(404).json({ error: 'User not found' });
        }

        // Optional: delete associated employee record or set active=false
        
        await prisma.user.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'User deleted successfully' });

    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Failed to delete user' });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                role: true,
                employee_id: true,
                created_at: true
            }
        });
        res.json(users);
    } catch (error) {
         console.error('Error fetching users:', error);
         res.status(500).json({ error: 'Failed to fetch users' });
    }
}

module.exports = {
    deleteUser,
    getAllUsers
};
