const prisma = require('../utils/db');

const getAllLevels = async (req, res) => {
    try {
        const levels = await prisma.level.findMany();
        res.json(levels);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving levels' });
    }
};

const createLevel = async (req, res) => {
    try {
        const { name, multiplier } = req.body;
        const level = await prisma.level.create({
            data: { name, multiplier: parseFloat(multiplier) }
        });
        res.status(201).json(level);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error creating level' });
    }
};

const updateLevel = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, multiplier } = req.body;
        const level = await prisma.level.update({
            where: { id: parseInt(id) },
            data: { name, multiplier: parseFloat(multiplier) }
        });
        res.json(level);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error updating level' });
    }
};

const deleteLevel = async (req, res) => {
    try {
        const { id } = req.params;

        const employeesUsingLevel = await prisma.employee.findFirst({
            where: { level_id: parseInt(id) }
        });

        if (employeesUsingLevel) {
            return res.status(400).json({ error: 'Cannot delete level assigned to employees' });
        }

        await prisma.level.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'Level deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error deleting level' });
    }
};

module.exports = {
    getAllLevels,
    createLevel,
    updateLevel,
    deleteLevel
};
