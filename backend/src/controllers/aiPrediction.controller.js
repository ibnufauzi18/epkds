const prisma = require('../utils/db');
const aiPredictionService = require('../services/aiPrediction.service');

const getEmployeePrediction = async (req, res) => {
    try {
        const { id } = req.params;

        // Fetch employee and their historical KPI summaries
        const employee = await prisma.employee.findUnique({
            where: { id: parseInt(id) },
            include: {
                kpi_summary: {
                    orderBy: { period: 'asc' }
                }
            }
        });

        if (!employee) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        const prediction = await aiPredictionService.generatePrediction(
            { name: employee.name, department: employee.department },
            employee.kpi_summary
        );

        // Filter response data based on who is requesting (Employee vs Manager)
        // If the logged-in user is an EMPLOYEE looking at their OWN record, hide the manager summary.
        // Currently relying on frontend logic or token roles broadly, but for safety:
        let responsePayload = { ...prediction };

        // Basic check assuming req.user.role exists from auth.middleware
        if (req.user && req.user.role === 'EMPLOYEE') {
            delete responsePayload.managerSummary;
        }

        res.json(responsePayload);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error generating AI prediction' });
    }
};

const getAtRiskEmployees = async (req, res) => {
    try {
        // Fetch all employees under this supervisor (or all if SuperAdmin)
        // For simplicity, we'll fetch all and analyze
        const employees = await prisma.employee.findMany({
            include: {
                kpi_summary: {
                    orderBy: { period: 'asc' }
                }
            }
        });

        const predictions = await Promise.all(employees.map(async emp => {
            const pred = await aiPredictionService.generatePrediction(
                { name: emp.name, department: emp.department },
                emp.kpi_summary
            );
            return {
                id: emp.id,
                name: emp.name,
                department: emp.department,
                ...pred
            };
        }));

        // Filter only HIGH risk for the manager dashboard
        const atRisk = predictions.filter(p => p.riskLevel === 'HIGH');

        res.json(atRisk);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error generating at-risk report' });
    }
};

module.exports = {
    getEmployeePrediction,
    getAtRiskEmployees
};
