/**
 * 4.1 Formula
 * Score_Component = (Actual / Target) * Weight
 * Total_Score = Σ Score_Component
 * Final_Score = Total_Score * Level_Multiplier
 */
const calculateComponentScore = (actual, target, weight) => {
    if (target === 0) return 0; // Prevent divide by zero
    // In TSD: weight is represented as percentage out of 100, e.g., 20
    // So if actual=10, target=10, weight=20 => (10/10) * 20 = 20
    return (parseFloat(actual) / parseFloat(target)) * parseFloat(weight);
};

/**
 * 4.2 Performance Classification
 * ≥110 Outstanding
 * 100–109 Exceed
 * 80–99 Meet
 * 60–79 Below
 * <60 Poor
 */
const getClassificationCategory = (score) => {
    if (score >= 110) return 'Outstanding';
    if (score >= 100) return 'Exceed';
    if (score >= 80) return 'Meet';
    if (score >= 60) return 'Below';
    return 'Poor';
};

/**
 * 4.3 Bonus Justification
 * Eligibility: If Final Score >= 100 -> Eligible
 * ≥110 -> 1.5, 100-109 -> 1.2, 80-99 -> 1.0, <80 -> 0
 */
const getBonusFactor = (score) => {
    if (score >= 110) return 1.5;
    if (score >= 100) return 1.2;
    if (score >= 80) return 1.0;
    return 0;
};

module.exports = {
    calculateComponentScore,
    getClassificationCategory,
    getBonusFactor
};
