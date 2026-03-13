import { useState, useEffect } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Users, TrendingUp, Award, Activity } from 'lucide-react';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const Dashboard = () => {
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const isEmployee = user?.role === 'EMPLOYEE';

    const [metrics, setMetrics] = useState({
        totalEmployees: 124,
        avgScore: 82.5,
        topPerformers: 15,
        departments: 8
    });

    const [aiInsights, setAiInsights] = useState(null);

    useEffect(() => {
        // Mocking an AI response fetch for the dashboard
        setAiInsights({
            riskLevel: 'HIGH',
            employeeSummary: "Our AI notes a recent dip in your performance metrics (71% down from 78%). Focus on time management and don't hesitate to reach out to your supervisor for technical blockers. Let's build a plan to regain momentum next quarter.",
            managerSummary: "AI ALERT: Alex is showing a high probability of continued underperformance. The recent score dropped by 7%. Recommended Action: Schedule a 1-on-1 immediately to discuss workload, identify skill gaps, and offer targeted mentorship or training courses for their Engineering role."
        });
    }, []);

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        color: '#94a3b8',
        plugins: {
            legend: {
                labels: { color: '#f8fafc', font: { family: "'Inter', sans-serif" } }
            }
        },
        scales: {
            y: {
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#94a3b8' }
            },
            x: {
                grid: { color: 'transparent' },
                ticks: { color: '#94a3b8' }
            }
        }
    };

    const barChartData = {
        labels: ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Support'],
        datasets: [
            {
                label: 'Average KPI Score by Department',
                data: [88, 82, 79, 85, 91, 76],
                backgroundColor: 'rgba(99, 102, 241, 0.8)',
                borderColor: '#6366f1',
                borderWidth: 1,
                borderRadius: 4,
                hoverBackgroundColor: '#818cf8'
            }
        ]
    };

    const doughnutData = {
        labels: ['Exceeds Expectations', 'Meets Expectations', 'Needs Improvement'],
        datasets: [
            {
                data: [25, 60, 15],
                backgroundColor: [
                    '#10b981', // green
                    '#6366f1', // indigo
                    '#f43f5e', // rose
                ],
                borderWidth: 0,
                hoverOffset: 4
            }
        ]
    };

    const statCards = [
        { title: 'Total Employees', value: metrics.totalEmployees, icon: <Users size={24} color="#6366f1" />, trend: '+4% this month' },
        { title: 'Average Score', value: `${metrics.avgScore}%`, icon: <Activity size={24} color="#ec4899" />, trend: '+1.2% this quarter' },
        { title: 'Top Performers', value: metrics.topPerformers, icon: <Award size={24} color="#10b981" />, trend: 'Consistent' },
        { title: 'Departments', value: metrics.departments, icon: <TrendingUp size={24} color="#f59e0b" />, trend: 'Active' }
    ];

    if (isEmployee) {
        return (
            <div className="animate-fade-in" style={{ padding: '0 24px' }}>
                <header className="page-header">
                    <h1 className="page-title">My Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.name || user?.email}</p>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '8px' }}>My Score</h3>
                        <p style={{ fontSize: '2.5rem', margin: 0, color: '#10b981', fontWeight: 'bold' }}>88%</p>
                    </div>
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Pending Goals</h3>
                        <p style={{ fontSize: '2.5rem', margin: 0, color: '#f59e0b', fontWeight: 'bold' }}>3</p>
                    </div>
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Feedback Requests</h3>
                        <p style={{ fontSize: '2.5rem', margin: 0, color: '#6366f1', fontWeight: 'bold' }}>1</p>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '24px', borderLeft: '4px solid #8b5cf6', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <div style={{ padding: '8px', background: 'rgba(139, 92, 246, 0.2)', borderRadius: '8px', color: '#8b5cf6' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', margin: 0, color: '#f8fafc' }}>AI Coaching Insights</h3>
                    </div>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                        Focus on completing your Q3 OKRs. Your current score of 88% is strong, but aligning closer to department targets will help secure the performance multiplier path for the next quarter. Keep up the good work!
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ padding: '0 24px' }}>
            <header className="page-header">
                <h1 className="page-title">Company Overview</h1>
                <p style={{ color: 'var(--text-muted)' }}>Real-time insights into organizational performance.</p>
            </header>

            {/* Metrics Row */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '24px',
                marginBottom: '32px'
            }}>
                {statCards.map((stat, index) => (
                    <div key={index} className="glass-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>{stat.title}</p>
                                <h3 style={{ fontSize: '2rem', margin: 0 }}>{stat.value}</h3>
                            </div>
                            <div style={{
                                padding: '10px',
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '12px'
                            }}>
                                {stat.icon}
                            </div>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: stat.trend.includes('+') ? '#10b981' : 'var(--text-muted)', margin: 0 }}>
                            {stat.trend}
                        </p>
                    </div>
                ))}
            </div>

            {/* AI Insights Row */}
            {aiInsights && (
                <div
                    className="glass-card"
                    style={{
                        marginBottom: '32px',
                        border: '1px solid rgba(236, 72, 153, 0.3)', // Pinkish border for AI
                        boxShadow: '0 0 15px rgba(236, 72, 153, 0.1)', // Subtle glow
                        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)'
                    }}
                >
                    <div style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                            <div style={{
                                padding: '8px',
                                background: 'rgba(236, 72, 153, 0.1)',
                                borderRadius: '8px',
                                color: '#ec4899'
                            }}>
                                {/* Sparkles Icon mimicking AI */}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" /></svg>
                            </div>
                            <h3 style={{ margin: 0, fontSize: '1.25rem', background: 'linear-gradient(to right, #ec4899, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                AI Performance Prediction Model
                            </h3>
                            {aiInsights.riskLevel === 'HIGH' && (
                                <span style={{ marginLeft: 'auto', background: 'rgba(244, 63, 94, 0.2)', color: '#f43f5e', padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                    HIGH RISK DETECTED
                                </span>
                            )}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px' }}>
                                <h4 style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Manager Coaching Summary</h4>
                                <p style={{ color: '#f8fafc', fontSize: '0.95rem', lineHeight: '1.5' }}>
                                    {aiInsights.managerSummary}
                                </p>
                            </div>
                            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px' }}>
                                <h4 style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Employee Action Plan</h4>
                                <p style={{ color: '#f8fafc', fontSize: '0.95rem', lineHeight: '1.5' }}>
                                    {aiInsights.employeeSummary}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Leaderboards Row */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '24px',
                marginBottom: '32px',
                '@media (max-width: 1024px)': {
                    gridTemplateColumns: '1fr'
                }
            }}>
                {/* Top 5 Performers */}
                <div className="glass-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Award size={24} color="#10b981" />
                        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Top 5 Performers</h3>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {[
                            { name: 'Sarah Chen', score: 98, role: 'Senior Developer' },
                            { name: 'Marcus Johnson', score: 96, role: 'Sales Director' },
                            { name: 'Elena Rodriguez', score: 95, role: 'UX Designer' },
                            { name: 'David Kim', score: 94, role: 'Product Manager' },
                            { name: 'Emily White', score: 93, role: 'HR Specialist' }
                        ].map((emp, i) => (
                            <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i !== 4 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.85rem' }}>
                                        #{i + 1}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: '500', color: '#f8fafc' }}>{emp.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{emp.role}</div>
                                    </div>
                                </div>
                                <div style={{ fontWeight: 'bold', color: '#10b981' }}>{emp.score}%</div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Bottom 5 Areas for Improvement */}
                <div className="glass-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <TrendingUp size={24} color="#f43f5e" style={{ transform: 'scaleY(-1)' }} />
                        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Bottom 5 (Focus Needed)</h3>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {[
                            { name: 'Alex Thompson', score: 62, role: 'Junior Engineer' },
                            { name: 'Jessica Davis', score: 68, role: 'Marketing Coord' },
                            { name: 'Raj Patel', score: 70, role: 'Sales Rep' },
                            { name: 'Lisa Martinez', score: 71, role: 'Customer Success' },
                            { name: 'Tom Wilson', score: 72, role: 'Data Analyst' }
                        ].map((emp, i) => (
                            <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i !== 4 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.85rem' }}>
                                        !
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: '500', color: '#f8fafc' }}>{emp.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{emp.role}</div>
                                    </div>
                                </div>
                                <div style={{ fontWeight: 'bold', color: '#f43f5e' }}>{emp.score}%</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Charts Row */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'revert', // Reset for media query ideally
                gridAutoFlow: 'column',
                gridAutoColumns: '1fr',
                gap: '24px',
                '@media (max-width: 1024px)': {
                    gridAutoFlow: 'row'
                }
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
                    <div className="glass-card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginBottom: '24px', fontSize: '1.2rem' }}>Department Performance</h3>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <Bar data={barChartData} options={chartOptions} />
                        </div>
                    </div>

                    <div className="glass-card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginBottom: '24px', fontSize: '1.2rem' }}>Performance Distribution</h3>
                        <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center' }}>
                            <Doughnut
                                data={doughnutData}
                                options={{
                                    ...chartOptions,
                                    scales: {}, // Remove scales for doughnut
                                    plugins: { ...chartOptions.plugins, legend: { position: 'bottom', labels: { color: '#f8fafc', padding: 20 } } }
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
