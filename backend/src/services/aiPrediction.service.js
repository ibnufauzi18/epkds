// src/services/aiPrediction.service.js

/**
 * A mock AI service that simulates analyzing employee historical KPI data
 * to predict future performance and generate actionable development plans.
 * In a production environment, this would call out to OpenAI or Gemini APIs with prompt engineering.
 */
const generatePrediction = async (employeeDetails, historicalScores) => {
    // Basic heuristic: Trend analysis
    // If scores are dropping over time, flag as high risk

    let riskLevel = 'LOW';
    let employeeSummary = '';
    let managerSummary = '';

    // Fallback if no data
    if (!historicalScores || historicalScores.length < 2) {
        return {
            riskLevel: 'UNKNOWN',
            employeeSummary: "We don't have enough historical data to generate an AI performance prediction yet. Keep submitting your KPIs!",
            managerSummary: "Insufficient data to generate a machine learning trend analysis. Ensure the employee has at least two quarters of recorded KPIs."
        };
    }

    // Sort chronologically (assuming period format is like '2025-Q1', standard alphabetical sort works)
    const sortedScores = [...historicalScores].sort((a, b) => a.period.localeCompare(b.period));

    const latestScore = sortedScores[sortedScores.length - 1].final_score;
    const previousScore = sortedScores[sortedScores.length - 2].final_score;

    const delta = latestScore - previousScore;

    if (delta < -5 || latestScore < 75) {
        riskLevel = 'HIGH';
        employeeSummary = `Our AI notes a recent dip in your performance metrics (${latestScore}% down from ${previousScore}%). Focus on time management and don't hesitate to reach out to your supervisor for technical blockers. Let's build a plan to regain momentum next quarter.`;
        managerSummary = `AI ALERT: ${employeeDetails.name} is showing a high probability of continued underperformance. The recent score dropped by ${Math.abs(delta)}%. Recommended Action: Schedule a 1-on-1 immediately to discuss workload, identify skill gaps, and offer targeted mentorship or training courses for their ${employeeDetails.department} role.`;
    } else if (delta < 0 || latestScore < 85) {
        riskLevel = 'MEDIUM';
        employeeSummary = `You are maintaining a steady pace, but there's room for optimization. Review recent feedback on your deliverables to identify minor efficiency gains. Keep pushing!`;
        managerSummary = `${employeeDetails.name} is stable but plateauing. To prevent a performance slump, introduce new challenges or responsibilities to keep them engaged.`;
    } else {
        riskLevel = 'LOW';
        employeeSummary = `Excellent work! Your performance trajectory is pointing upward. Keep up the high standards and consider mentoring junior team members.`;
        managerSummary = `${employeeDetails.name} is exceeding expectations with a positive growth trend. Consider them for leadership track or advanced ${employeeDetails.department} projects. Reward their consistency to maintain high morale.`;
    }

    return {
        riskLevel,
        employeeSummary,
        managerSummary,
        delta,
        latestScore
    };
};

module.exports = {
    generatePrediction
};
