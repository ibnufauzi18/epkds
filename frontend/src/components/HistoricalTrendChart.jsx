import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const HistoricalTrendChart = ({ trends }) => {
    // trends expected format: [{ period: '2025-Q1', final_score: 85 }, { period: '2025-Q2', final_score: 88 }, ...]

    const data = {
        labels: trends.map(t => t.period),
        datasets: [
            {
                label: 'KPI Score Trend',
                data: trends.map(t => t.final_score),
                fill: false,
                borderColor: '#10b981',
                backgroundColor: '#10b981',
                tension: 0.3,
                pointRadius: 4,
                pointHoverRadius: 6
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        color: '#94a3b8',
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return `Score: ${context.raw}%`;
                    }
                }
            }
        },
        scales: {
            y: {
                min: 0,
                max: 100,
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#94a3b8' }
            },
            x: {
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#94a3b8' }
            }
        }
    };

    return (
        <div style={{ height: '300px', width: '100%' }}>
            <Line data={data} options={options} />
        </div>
    );
};

export default HistoricalTrendChart;
