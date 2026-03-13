import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Upload, LogOut, Target, MessageSquare, UserCircle } from 'lucide-react';
import { useState } from 'react';
import NotificationMenu from './NotificationMenu';
import ChangePasswordModal from './ChangePasswordModal';

const Layout = ({ setAuth }) => {
    const location = useLocation();
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setAuth(false);
    };

    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const isManagerOrAbove = ['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'MANAGER'].includes(currentUser.role);

    const navItems = [
        { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/goals', label: 'OKRs & Goals', icon: <Target size={20} /> },
        ...(isManagerOrAbove ? [{ path: '/employees', label: 'Employees', icon: <Users size={20} /> }] : []),
        { path: '/feedback', label: '360 Feedback', icon: <MessageSquare size={20} /> },
        ...(isManagerOrAbove ? [{ path: '/upload', label: 'KPI Upload', icon: <Upload size={20} /> }] : [])
    ];

    return (
        <div className="app-container">
            <aside style={{
                width: '260px',
                background: 'rgba(15, 17, 26, 0.8)',
                backdropFilter: 'blur(20px)',
                borderRight: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                padding: '24px 0'
            }}>
                <div style={{ padding: '0 24px', marginBottom: '40px' }}>
                    <h2 style={{
                        fontSize: '1.5rem',
                        background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        EPKDS <span style={{ fontSize: '0.8rem', background: '#ec4899', color: 'white', WebkitTextFillColor: 'white', padding: '2px 8px', borderRadius: '12px' }}>PRO</span>
                    </h2>
                </div>

                <nav style={{ flex: 1, padding: '0 12px' }}>
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 16px',
                                    marginBottom: '8px',
                                    borderRadius: '12px',
                                    textDecoration: 'none',
                                    color: isActive ? 'white' : 'var(--text-muted)',
                                    background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                                    border: isActive ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                                    transition: 'all 0.3s ease'
                                }}
                                className="nav-link"
                            >
                                <span style={{ color: isActive ? 'var(--primary-color)' : 'inherit' }}>{item.icon}</span>
                                <span style={{ fontWeight: isActive ? '600' : '500' }}>{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>

                <div style={{ padding: '0 24px' }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            width: '100%',
                            padding: '12px 16px',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '12px',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            fontFamily: 'inherit',
                            fontSize: '0.9rem'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.color = '#ef4444';
                            e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.color = 'var(--text-muted)';
                            e.currentTarget.style.borderColor = 'var(--border-color)';
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        }}
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            <main className="main-content" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '300px',
                    background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.05) 0%, transparent 100%)',
                    pointerEvents: 'none',
                    zIndex: -1
                }} />

                <header style={{
                    height: '80px',
                    flexShrink: 0,
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    padding: '0 32px',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    gap: '16px'
                }}>
                    <button
                        onClick={() => setIsPasswordModalOpen(true)}
                        style={{
                            background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-muted)',
                            cursor: 'pointer', padding: '10px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'inherit'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                    >
                        <UserCircle size={18} />
                        Account Settings
                    </button>
                    <NotificationMenu />
                </header>

                <div style={{ flex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </div>
            </main>

            <ChangePasswordModal
                isOpen={isPasswordModalOpen}
                onClose={() => setIsPasswordModalOpen(false)}
            />
        </div>
    );
};

export default Layout;
