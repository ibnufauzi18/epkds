import { useState } from 'react';
import { MessageSquare, Star, Send } from 'lucide-react';

const Feedback = () => {
    const [pendingRequests, setPendingRequests] = useState([
        { id: 1, reviewee: 'Alex Thompson', role: 'Junior Engineer', period: '2026-Q1' },
        { id: 2, reviewee: 'Sarah Chen', role: 'Senior Developer', period: '2026-Q1' }
    ]);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [feedbackText, setFeedbackText] = useState('');
    const [rating, setRating] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();
        // In real app: POST to /api/feedback/submit/:id
        setPendingRequests(prev => prev.filter(r => r.id !== selectedRequest.id));
        setSelectedRequest(null);
        setFeedbackText('');
        setRating(0);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '0 24px', display: 'flex', gap: '24px', height: 'calc(100vh - 100px)' }}>

            {/* Left Sidebar: Pending Requests */}
            <div className="glass-card" style={{ width: '350px', display: 'flex', flexDirection: 'column', flexShrink: 0, overflow: 'hidden' }}>
                <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <h2 style={{ margin: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <MessageSquare size={20} color="#6366f1" />
                        Pending Reviews
                    </h2>
                </div>
                <div style={{ overflowY: 'auto', flex: 1, padding: '16px' }}>
                    {pendingRequests.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '40px' }}>You have no pending feedback requests.</p>
                    ) : (
                        pendingRequests.map(req => (
                            <div
                                key={req.id}
                                onClick={() => setSelectedRequest(req)}
                                style={{
                                    padding: '16px',
                                    background: selectedRequest?.id === req.id ? 'rgba(99, 102, 241, 0.1)' : 'rgba(0,0,0,0.2)',
                                    border: `1px solid ${selectedRequest?.id === req.id ? 'rgba(99, 102, 241, 0.4)' : 'transparent'}`,
                                    borderRadius: '12px',
                                    marginBottom: '12px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ fontWeight: '500', color: '#f8fafc', marginBottom: '4px' }}>{req.reviewee}</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{req.role} &bull; {req.period}</div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Main Area: Feedback Form */}
            <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px' }}>
                {!selectedRequest ? (
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        <MessageSquare size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
                        <h3>Select a colleague to review</h3>
                        <p>Your constructive feedback helps the team grow.</p>
                    </div>
                ) : (
                    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ marginBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '24px' }}>
                            <h2 style={{ fontSize: '1.5rem', margin: '0 0 8px 0' }}>Provide Feedback for {selectedRequest.reviewee}</h2>
                            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Reviewing performance for {selectedRequest.period}</p>
                        </div>

                        <form onSubmit={handleSubmit} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <div style={{ marginBottom: '24px' }}>
                                <label className="input-label" style={{ marginBottom: '12px' }}>Overall Performance Rating</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            style={{
                                                background: 'none', border: 'none', cursor: 'pointer',
                                                color: rating >= star ? '#f59e0b' : 'var(--text-muted)',
                                                transition: 'all 0.2s', padding: '8px'
                                            }}
                                        >
                                            <Star fill={rating >= star ? '#f59e0b' : 'none'} size={32} />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="input-group" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <label className="input-label">Constructive Feedback & Comments</label>
                                <textarea
                                    className="input-field"
                                    style={{ flex: 1, resize: 'none', padding: '16px', minHeight: '200px' }}
                                    placeholder="What went well? What could be improved? Be specific and helpful..."
                                    value={feedbackText}
                                    onChange={(e) => setFeedbackText(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
                                <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '12px 32px', display: 'flex', alignItems: 'center', gap: '12px' }} disabled={rating === 0 || !feedbackText}>
                                    <Send size={18} />
                                    Submit Feedback
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Feedback;
