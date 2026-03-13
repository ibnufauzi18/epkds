const prisma = require('../utils/db');

const getAllRoles = async (req, res) => {
    try {
        const roles = await prisma.role.findMany();
        res.json(roles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving roles' });
    }
};

const createRole = async (req, res) => {
    try {
        const { name, description } = req.body;
        const role = await prisma.role.create({
            data: { name, description }
        });
        res.status(201).json(role);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error creating role' });
    }
};

const updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        const role = await prisma.role.update({
            where: { id: parseInt(id) },
            data: { name, description }
        });
        res.json(role);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error updating role' });
    }
};

const deleteRole = async (req, res) => {
    try {
        const { id } = req.params;

        // Cannot delete role if employees assigned
        const employeesUsingRole = await prisma.employee.findFirst({
            where: { role_id: parseInt(id) }
        });

        if (employeesUsingRole) {
            return res.status(400).json({ error: 'Cannot delete role assigned to employees' });
        }

        await prisma.role.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'Role deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error deleting role' });
    }
};

module.exports = {
    getAllRoles,
    createRole,
    updateRole,
    deleteRole
};
