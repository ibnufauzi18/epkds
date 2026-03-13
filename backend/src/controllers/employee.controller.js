const prisma = require('../utils/db');
const bcrypt = require('bcryptjs');

const getAllEmployees = async (req, res) => {
    try {
        const role = req.user?.role;
        const currentEmpId = req.user?.employee_id;
        let whereClause = {};

        if (role === 'EMPLOYEE' && currentEmpId) {
             whereClause.id = currentEmpId;
        } else if (['MANAGER', 'DIRECTOR'].includes(role) && currentEmpId) {
             // Manager sees themselves and their subordinates
             whereClause = {
                 OR: [
                     { id: currentEmpId },
                     { supervisor_id: currentEmpId }
                 ]
             };
        }

        const employees = await prisma.employee.findMany({
            where: whereClause,
            include: {
                role: true,
                level: true,
                supervisor: { select: { id: true, name: true } },
                user: { select: { email: true, role: true } }
            }
        });
        res.json(employees);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving employees' });
    }
};

const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await prisma.employee.findUnique({
            where: { id: parseInt(id) },
            include: {
                role: true,
                level: true,
                supervisor: { select: { id: true, name: true } },
                subordinates: { select: { id: true, name: true, department: true } },
                user: { select: { email: true, role: true } }
            }
        });

        if (!employee) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.json(employee);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving employee' });
    }
};

const createEmployee = async (req, res) => {
    try {
        const { name, email, role, level, join_date, status, department, supervisor_id } = req.body;

        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash('Welcome123!', salt);

        // Find system role
        let systemRole = role || 'EMPLOYEE'; // "SUPER_ADMIN", "ADMIN", "EMPLOYEE"

        // Find role_id if applicable
        let role_id = null;
        if (role) {
            let roleObj = await prisma.role.findFirst({ where: { name: role } });
            if (!roleObj) roleObj = await prisma.role.create({ data: { name: role } });
            role_id = roleObj.id;
        }

        // Find level_id dynamically
        let db_level_id = null;
        if (level) {
            let levelObj = await prisma.level.findFirst({ where: { name: level } });
            if (!levelObj) levelObj = await prisma.level.create({ data: { name: level, multiplier: 1.0 } });
            db_level_id = levelObj.id;
        }

        const newEmployee = await prisma.$transaction(async (tx) => {
            const employee = await tx.employee.create({
                data: {
                    name,
                    email,
                    role_id,
                    level_id: db_level_id,
                    join_date: join_date ? new Date(join_date) : new Date(),
                    status: status || 'Active',
                    department,
                    supervisor_id: supervisor_id ? parseInt(supervisor_id) : undefined
                }
            });

            await tx.user.create({
                data: {
                    email,
                    password_hash,
                    role: systemRole,
                    employee_id: employee.id
                }
            });

            return employee;
        });

        res.status(201).json(newEmployee);
    } catch (error) {
        console.error(error);
        if (error.code === 'P2002') return res.status(400).json({ error: 'Email already exists' });
        res.status(500).json({ error: 'Server error creating employee' });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, role_id, level_id, join_date, status, department, supervisor_id } = req.body;
        const employee = await prisma.employee.update({
            where: { id: parseInt(id) },
            data: {
                name,
                email,
                role_id: role_id ? parseInt(role_id) : undefined,
                level_id: level_id ? parseInt(level_id) : undefined,
                join_date: join_date ? new Date(join_date) : undefined,
                status,
                department,
                supervisor_id: supervisor_id !== undefined ? (supervisor_id ? parseInt(supervisor_id) : null) : undefined
            }
        });
        res.json(employee);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error updating employee' });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.$transaction([
            prisma.user.deleteMany({ where: { employee_id: parseInt(id) } }),
            prisma.kpiRecord.deleteMany({ where: { employee_id: parseInt(id) } }),
            prisma.kpiSummary.deleteMany({ where: { employee_id: parseInt(id) } }),
            prisma.goal.deleteMany({ where: { employee_id: parseInt(id) } }),
            prisma.feedback.deleteMany({ where: { reviewer_id: parseInt(id) } }),
            prisma.feedback.deleteMany({ where: { reviewee_id: parseInt(id) } }),
            
            // Finally delete the employee
            prisma.employee.delete({
                where: { id: parseInt(id) }
            })
        ]);

        res.json({ message: 'Employee and associated data deleted successfully' });
    } catch (error) {
        console.error("Error deleting employee:", error);
        res.status(500).json({ error: 'Server error deleting employee' });
    }
};

const getOrgChart = async (req, res) => {
    try {
        // Fetch all employees holding the top-level roles (Director)
        const topLevel = await prisma.employee.findMany({
            where: { supervisor_id: null },
            include: {
                subordinates: {
                    include: {
                        subordinates: true // we can nest this further if needed, or build it recursively
                    }
                }
            }
        });
        res.json(topLevel);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving org chart' });
    }
};

module.exports = {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    getOrgChart
};
