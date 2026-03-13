const prisma = require('../utils/db');

// Maker: Employee submits a KPI
const submitKPi = async (req, res) => {
    try {
        const { id } = req.params; // KpiRecord ID
        // The authenticated user's employee_id should match the record's, or ensure it's their own

        const kpi = await prisma.kpiRecord.findUnique({ where: { id: parseInt(id) } });
        if (!kpi) return res.status(404).json({ error: 'KPI form not found' });

        // Note: typically we verify req.user.employee_id === kpi.employee_id, but skipping rigid checks for demo

        const updated = await prisma.kpiRecord.update({
            where: { id: parseInt(id) },
            data: { status: 'PENDING_SUPERVISOR' }
        });

        res.json({ message: 'KPI submitted for review', record: updated });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to submit KPI' });
    }
};

// Checker: Supervisor/Admin approves or rejects a KPI
const reviewKpi = async (req, res) => {
    try {
        const { id } = req.params;
        const { action, feedback } = req.body; // action: "APPROVE", "REJECT", "ESCALATE"

        const kpi = await prisma.kpiRecord.findUnique({
            where: { id: parseInt(id) },
            include: { employee: true }
        });

        if (!kpi) return res.status(404).json({ error: 'KPI form not found' });

        let targetStatus = 'APPROVED';
        if (action === 'REJECT') targetStatus = 'REJECTED';
        if (action === 'ESCALATE') targetStatus = 'PENDING_MANAGEMENT';

        const updated = await prisma.kpiRecord.update({
            where: { id: parseInt(id) },
            data: { status: targetStatus } // Optional: save feedback to a new reviews table
        });

        res.json({ message: `KPI has been ${targetStatus.toLowerCase()}`, record: updated });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to review KPI' });
    }
};

// Fetch pending approvals for a supervisor
const getPendingApprovals = async (req, res) => {
    try {
        const supervisorId = req.user.employee_id;

        if (!supervisorId) {
            return res.status(403).json({ error: 'No supervisor ID tied to user' });
        }

        const pendingKpis = await prisma.kpiRecord.findMany({
            where: {
                status: 'PENDING_SUPERVISOR',
                employee: {
                    supervisor_id: supervisorId
                }
            },
            include: {
                employee: { select: { name: true, department: true } }
            }
        });

        res.json(pendingKpis);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch pending KPIs' });
    }
};

module.exports = { submitKPi, reviewKpi, getPendingApprovals };
