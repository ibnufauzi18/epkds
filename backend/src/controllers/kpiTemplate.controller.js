const prisma = require('../utils/db');

const getTemplatesByRole = async (req, res) => {
    try {
        const { roleId } = req.params;
        const templates = await prisma.kpiTemplate.findMany({
            where: { role_id: parseInt(roleId) }
        });
        res.json(templates);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving KPI templates' });
    }
};

const saveRoleTemplates = async (req, res) => {
    try {
        const { roleId } = req.params;
        const { templates } = req.body; // Array of { kpi_name, target_value, weight }

        // Validate 100% weight sum
        const totalWeight = templates.reduce((sum, t) => sum + parseFloat(t.weight), 0);
        if (Math.abs(totalWeight - 100) > 0.01) {
            return res.status(400).json({ error: 'Total weight must equal 100%' });
        }

        // Transaction to delete old ones and insert new ones
        await prisma.$transaction([
            prisma.kpiTemplate.deleteMany({
                where: { role_id: parseInt(roleId) }
            }),
            prisma.kpiTemplate.createMany({
                data: templates.map(t => ({
                    role_id: parseInt(roleId),
                    kpi_name: t.kpi_name,
                    target_value: t.target_value,
                    weight: t.weight
                }))
            })
        ]);

        res.json({ message: 'KPI templates saved successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error saving KPI templates' });
    }
};

module.exports = {
    getTemplatesByRole,
    saveRoleTemplates
};
