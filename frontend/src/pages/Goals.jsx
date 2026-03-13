import { useState, useEffect } from 'react';
import { Target, Plus, CheckCircle2 } from 'lucide-react';

const Goals = () => {
    const [goals, setGoals] = useState([
        {
            id: 1,
            title: 'Launch New Performance Module',
            period: '2026-Q2',
            status: 'ACTIVE',
            key_results: [
                { id: 1, description: 'Complete backend APIs', target_value: 100, current_value: 100 },
                { id: 2, description: 'Design frontend UI', target_value: 100, current_value: 50 },
                { id: 3, description: 'Onboard 5 test users', target_value: 5, current_value: 0 }
            ]
        }
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // In a real scenario, this would fetch from /api/goals/employee/:id

    return (
        <div className="animate-fade-in" style={{ padding: '0 24px' }}>
            <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 className="page-title">Goal Management (OKRs)</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Define and track Objectives and Key Results.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="btn-primary" style={{ width: 'auto', padding: '10px 20px' }}>
                    <Plus size={18} /> Add Goal
                </button>
            </header>

            <div style={{ display: 'grid', gap: '24px' }}>
                {goals.map(goal => (
                    <div key={goal.id} className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '12px', color: '#818cf8' }}>
                                    <Target size={24} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{goal.title}</h3>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Period: {goal.period}</span>
                                </div>
                            </div>
                            <span style={{ padding: '4px 12px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                {goal.status}
                            </span>
                        </div>

                        <div style={{ marginTop: '24px' }}>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Results</h4>
                            {goal.key_results.map(kr => {
                                const progress = (kr.current_value / kr.target_value) * 100;
                                return (
                                    <div key={kr.id} style={{ marginBottom: '16px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                                            <span>{kr.description}</span>
                                            <span style={{ color: 'var(--text-muted)' }}>{kr.current_value} / {kr.target_value}</span>
                                        </div>
                                        <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${progress}%`, background: progress === 100 ? '#10b981' : '#6366f1', borderRadius: '4px', transition: 'width 0.5s ease' }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '32px' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Add New Goal</h2>
                        <div className="input-group">
                            <label className="input-label">Objective Title</label>
                            <input type="text" className="input-field" placeholder="E.g. Improve System Performance" />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Target Period</label>
                            <input type="text" className="input-field" defaultValue="2026-Q2" />
                        </div>
                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end', marginTop: '32px' }}>
                            <button onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px', background: 'transparent', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={() => setIsModalOpen(false)} className="btn-primary" style={{ width: 'auto', padding: '10px 24px' }}>Save Goal</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Goals;
