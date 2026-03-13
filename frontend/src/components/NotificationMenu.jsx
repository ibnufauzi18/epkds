import { useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';

const NotificationMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'New Feedback Request', message: 'You have been asked to review Sarah Chen for Q1.', is_read: false, time: '2 hours ago' },
        { id: 2, title: 'KPIs Approved', message: 'Your Q4 KPIs have been approved by direct supervisor.', is_read: true, time: '1 day ago' },
        { id: 3, title: 'Goal Reminder', message: 'Update progress on "System Performance" OKR.', is_read: false, time: '3 hours ago' }
    ]);

    const unreadCount = notifications.filter(n => !n.is_read).length;

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n));
    };

    return (
        <div style={{ position: 'relative' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'relative', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    width: '40px', height: '40px', borderRadius: '50%', color: '#f8fafc',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                    transition: 'all 0.2s'
                }}
            >
                <Bell size={20} />
                {unreadCount > 0 && (
                    <span style={{
                        position: 'absolute', top: '-2px', right: '-2px', background: '#f43f5e',
                        color: 'white', fontSize: '0.65rem', fontWeight: 'bold', width: '18px', height: '18px',
                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg-color)'
                    }}>
                        {unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="glass-card animate-fade-in" style={{
                    position: 'absolute', top: '50px', right: '0', width: '350px',
                    padding: '0', zIndex: 50, overflow: 'hidden',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                }}>
                    <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h4 style={{ margin: 0, fontSize: '1rem' }}>Notifications</h4>
                        {unreadCount > 0 && (
                            <button onClick={() => setNotifications(notifications.map(n => ({ ...n, is_read: true })))} style={{ background: 'none', border: 'none', color: '#6366f1', fontSize: '0.8rem', cursor: 'pointer' }}>
                                Mark all as read
                            </button>
                        )}
                    </div>

                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        {notifications.length === 0 ? (
                            <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No notifications</div>
                        ) : (
                            notifications.map(notif => (
                                <div
                                    key={notif.id}
                                    onClick={() => markAsRead(notif.id)}
                                    style={{
                                        padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.02)',
                                        background: notif.is_read ? 'transparent' : 'rgba(99, 102, 241, 0.05)',
                                        cursor: 'pointer', transition: 'background 0.2s',
                                        display: 'flex', gap: '12px', alignItems: 'flex-start'
                                    }}
                                >
                                    <div style={{ marginTop: '2px', color: notif.is_read ? 'var(--text-muted)' : '#6366f1' }}>
                                        {notif.is_read ? <CheckCircle2 size={16} /> : <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1', margin: '4px' }}></div>}
                                    </div>
                                    <div>
                                        <h5 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', color: notif.is_read ? 'var(--text-muted)' : '#f8fafc' }}>{notif.title}</h5>
                                        <p style={{ margin: '0 0 8px 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{notif.message}</p>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', opacity: 0.7 }}>{notif.time}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationMenu;
