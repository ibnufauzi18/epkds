const prisma = require('../utils/db');

const createGoal = async (req, res) => {
    try {
        const { employee_id, title, description, period, key_results } = req.body;

        const goal = await prisma.goal.create({
            data: {
                employee_id: parseInt(employee_id),
                title,
                description,
                period,
                key_results: {
                    create: key_results || []
                }
            },
            include: {
                key_results: true
            }
        });

        res.status(201).json(goal);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create goal' });
    }
};

const getGoalsByEmployee = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const requestedId = parseInt(employeeId);
        
        // RBAC logic
        const role = req.user?.role;
        const currentEmpId = req.user?.employee_id;
        
        if (role === 'EMPLOYEE' && requestedId !== currentEmpId) {
             return res.status(403).json({ error: 'Access denied' });
        } else if (['MANAGER', 'DIRECTOR'].includes(role) && requestedId !== currentEmpId) {
            // Check if requested employee is a subordinate
            const subordinate = await prisma.employee.findFirst({
                where: { id: requestedId, supervisor_id: currentEmpId }
            });
            if (!subordinate) {
                 return res.status(403).json({ error: 'Access denied. Employee is not a subordinate.' });
            }
        }

        const goals = await prisma.goal.findMany({
            where: { employee_id: requestedId },
            include: { key_results: true },
            orderBy: { created_at: 'desc' }
        });
        res.json(goals);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch goals' });
    }
};

const updateKeyResult = async (req, res) => {
    try {
        const { id } = req.params;
        const { current_value } = req.body;

        const updated = await prisma.keyResult.update({
            where: { id: parseInt(id) },
            data: { current_value: parseFloat(current_value) }
        });

        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update key result' });
    }
};

module.exports = {
    createGoal,
    getGoalsByEmployee,
    updateKeyResult
};
