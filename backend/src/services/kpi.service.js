const prisma = require('../utils/db');
const calculationService = require('./calculation.service');

/**
 * Process uploaded KPI data for a period
 * Expected data rows: [{ Name | KPI | Target | Actual | Period }]
 */
const processKpiUpload = async (rows) => {
    const results = [];
    const errors = [];

    // Group rows by Employee Name (assuming Name is unique or acts as identifier) + Period
    const employeeData = {};
    for (const row of rows) {
        const name = row['Name'];
        const period = row['Period'];
        const kpiName = row['KPI'];
        const target = row['Target'];
        const actual = row['Actual'];

        if (!name || !period || !kpiName) {
            errors.push(`Invalid row format: missing required fields in ${JSON.stringify(row)}`);
            continue;
        }

        const key = `${name}_${period}`;
        if (!employeeData[key]) {
            employeeData[key] = { name, period, kpis: [] };
        }
        employeeData[key].kpis.push({ kpiName, target, actual });
    }

    // Process each employee's KPIs
    for (const key in employeeData) {
        const data = employeeData[key];

        try {
            // 1. Find the employee
            const employee = await prisma.employee.findFirst({
                where: { name: data.name },
                include: { level: true, role: true }
            });

            if (!employee) {
                errors.push(`Employee not found: ${data.name}`);
                continue;
            }

            if (!employee.role_id) {
                errors.push(`Employee ${data.name} has no role assigned`);
                continue;
            }

            // 2. Fetch templates for their role
            const templates = await prisma.kpiTemplate.findMany({
                where: { role_id: employee.role_id }
            });

            if (templates.length === 0) {
                errors.push(`No KPI templates found for role of employee ${data.name}`);
                continue;
            }

            // Calculate score
            let totalScore = 0;
            const recordsToSave = [];

            for (const kpi of data.kpis) {
                // Find matching template
                const template = templates.find(t => t.kpi_name === kpi.kpiName);
                if (!template) {
                    errors.push(`KPI ${kpi.kpiName} not found in template for employee ${data.name}`);
                    continue; // Or ignore
                }

                const weight = template.weight;
                const componentScore = calculationService.calculateComponentScore(kpi.actual, kpi.target, weight);
                totalScore += componentScore;

                recordsToSave.push({
                    employee_id: employee.id,
                    period: data.period,
                    kpi_name: kpi.kpiName,
                    actual: parseFloat(kpi.actual),
                    target: parseFloat(kpi.target),
                    calculated_component: componentScore
                });
            }

            // Calculate final score
            const multiplier = employee.level ? parseFloat(employee.level.multiplier) : 1.0;
            const finalScore = totalScore * multiplier;
            const category = calculationService.getClassificationCategory(finalScore);

            // Save to DB in transaction
            await prisma.$transaction(async (tx) => {
                // Remove existing records for this employee+period if any
                await tx.kpiRecord.deleteMany({
                    where: { employee_id: employee.id, period: data.period }
                });
                await tx.kpiSummary.deleteMany({
                    where: { employee_id: employee.id, period: data.period }
                });

                // Insert records
                await tx.kpiRecord.createMany({ data: recordsToSave });

                // Insert summary
                await tx.kpiSummary.create({
                    data: {
                        employee_id: employee.id,
                        period: data.period,
                        total_score: totalScore,
                        final_score: finalScore,
                        category: category
                    }
                });
            });

            results.push({
                employee: data.name,
                period: data.period,
                totalScore,
                finalScore,
                category
            });

        } catch (error) {
            console.error(error);
            errors.push(`Error processing employee ${data.name}: ${error.message}`);
        }
    }

    return { results, errors };
};

module.exports = {
    processKpiUpload
};
