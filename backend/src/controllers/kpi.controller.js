const prisma = require('../utils/db');
const excelParser = require('../utils/excelParser');
const kpiService = require('../services/kpi.service');

const uploadKpi = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No excel file uploaded' });
        }

        const dataRows = excelParser.parseExcelFile(req.file.buffer);
        const { results, errors } = await kpiService.processKpiUpload(dataRows);

        res.json({
            message: 'KPI upload processed',
            successCount: results.length,
            errorCount: errors.length,
            results,
            errors
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error processing upload' });
    }
};

const getSummary = async (req, res) => {
    try {
        const { period, view } = req.query; // e.g., view=subordinates
        const whereClause = period ? { period } : {};
        
        // RBAC filtering
        const role = req.user?.role;
        const employeeId = req.user?.employee_id;
        
        if (role === 'EMPLOYEE' && employeeId) {
             whereClause.employee_id = employeeId;
        } else if (['MANAGER', 'DIRECTOR'].includes(role) && employeeId) {
             // If manager/director wants to see their team's reports
             // Fetch employee IDs of subordinates
             const subordinates = await prisma.employee.findMany({
                 where: { supervisor_id: employeeId },
                 select: { id: true }
             });
             const subordinateIds = subordinates.map(sub => sub.id);
             
             // They can see their own data and their subordinates' data
             whereClause.employee_id = { in: [employeeId, ...subordinateIds] };
        }

        const summaries = await prisma.kpiSummary.findMany({
            where: whereClause,
            include: {
                employee: {
                    include: {
                        role: true,
                        level: true,
                        supervisor: true
                    }
                }
            },
            orderBy: { final_score: 'desc' }
        });

        res.json(summaries);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving KPI summary' });
    }
};

const getEmployeeKpi = async (req, res) => {
    try {
        const { id } = req.params;
        const { period } = req.query;
        
        // RBAC: employees can only view their own
        const role = req.user?.role;
        const employeeId = req.user?.employee_id;
        
        if (role === 'EMPLOYEE' && employeeId && parseInt(id) !== employeeId) {
             return res.status(403).json({ error: 'Access denied to other employees KPI data.' });
        } else if (['MANAGER', 'DIRECTOR'].includes(role) && employeeId && parseInt(id) !== employeeId) {
            // Check if requested employee is a subordinate
            const subordinate = await prisma.employee.findFirst({
                where: { id: parseInt(id), supervisor_id: employeeId }
            });
            if (!subordinate) {
                 return res.status(403).json({ error: 'Access denied. Employee is not a subordinate.' });
            }
        }


        const whereClause = { employee_id: parseInt(id) };
        if (period) whereClause.period = period;

        const records = await prisma.kpiRecord.findMany({
            where: whereClause
        });

        const summary = await prisma.kpiSummary.findMany({
            where: whereClause
        });

        res.json({ records, summary });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving employee KPI' });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        // RBAC logic for generic stats
        const role = req.user?.role;
        const employeeId = req.user?.employee_id;
        
        if (role === 'EMPLOYEE') {
            // If employee, return simplified stats or 0s
             const employeeStats = await prisma.kpiSummary.aggregate({
                where: { employee_id: employeeId },
                _avg: { final_score: true }
             });
             return res.json({
                totalEmployees: 1, // just them
                topPerformers: employeeStats._avg.final_score >= 90 ? 1 : 0,
                departments: [],
                avgScore: employeeStats._avg.final_score || 0
             });
        }
        
        const totalEmployees = await prisma.employee.count();
        const topPerformers = await prisma.kpiSummary.count({ where: { final_score: { gte: 90 } } });

        // Group by department for resource allocation
        const departments = await prisma.employee.groupBy({
            by: ['department'],
            _count: {
                id: true
            }
        });

        // Avg Score overall (could filter by period)
        const avgScoreAgg = await prisma.kpiSummary.aggregate({
            _avg: {
                final_score: true
            }
        });

        res.json({
            totalEmployees,
            topPerformers,
            departments,
            avgScore: avgScoreAgg._avg.final_score || 0
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving dashboard stats' });
    }
};

const getHistoricalTrends = async (req, res) => {
    try {
        let employeeIdFilter = parseInt(req.params.id);
        
        // Check if no explicit ID passed or if employee trying to access others
        if (!employeeIdFilter || isNaN(employeeIdFilter)) {
            // Try query param if not in route
             employeeIdFilter = req.query.employeeId ? parseInt(req.query.employeeId) : req.user?.employee_id;
        }

        const role = req.user?.role;
        const currentEmpId = req.user?.employee_id;

        if (role === 'EMPLOYEE' && employeeIdFilter !== currentEmpId) {
           return res.status(403).json({ error: 'Access denied' });
        } else if (['MANAGER', 'DIRECTOR'].includes(role) && employeeIdFilter !== currentEmpId) {
            // Check if requested employee is a subordinate
            const subordinate = await prisma.employee.findFirst({
                where: { id: employeeIdFilter, supervisor_id: currentEmpId }
            });
            if (!subordinate) {
                 return res.status(403).json({ error: 'Access denied. Employee is not a subordinate.' });
            }
        }


        const trends = await prisma.kpiSummary.findMany({
            where: { employee_id: employeeIdFilter },
            orderBy: { period: 'asc' },
            select: {
                period: true,
                final_score: true
            }
        });
        res.json(trends);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error retrieving historical trends' });
    }
};

module.exports = {
    uploadKpi,
    getSummary,
    getEmployeeKpi,
    getDashboardStats,
    getHistoricalTrends
};
