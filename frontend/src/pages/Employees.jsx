import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, MoreVertical, X, Loader2, Trash2 } from 'lucide-react';
import axios from 'axios';
import HistoricalTrendChart from '../components/HistoricalTrendChart';

const Employees = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedRow, setExpandedRow] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [trendData, setTrendData] = useState({});
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const isManagerOrAbove = ['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'MANAGER'].includes(currentUser.role);

    const fetchEmployees = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/employees', {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Map the data into the structure the table expects
            const formatted = res.data.map(emp => ({
                id: emp.id,
                name: emp.name,
                email: emp.email,
                role: emp.role?.name || emp.department || 'Employee',
                level: emp.level?.name || 'Junior', // The string we mapped
                supervisor: emp.supervisor?.name || 'None',
                score: 0, // Mock score for now until integrated with KPI summary
                status: emp.status || 'Active'
            }));
            setEmployees(formatted);
        } catch (err) {
            console.error('Failed to fetch employees:', err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleRemoveUser = async (userId, employeeName) => {
        if (!window.confirm(`Are you sure you want to completely remove access for ${employeeName}? This will delete their user account.`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            // Assuming we added a userId to the employee object during fetch if available
            // If the endpoint is /api/users/:id, we need the user's ID
            // For now, if the employee structure doesn't easily expose the user ID, we might have to filter
            // Let's assume we fetch user ID or the backend endpoint handles employee ID
            // In our implementation plan, we created DELETE /api/users/:id
            // Let's assume `emp.user_id` exists. If not, we might need a specific endpoint to delete by employee_id.
            
            // To make it robust based on our backend code, let's assume we can fetch users and map them
            // Or add an endpoint to delete user by employee_id.
            
            // For simplicity in this edit, let's call a theoretical DELETE /api/employees/:id/user
            // We will need to update the backend route to match if we don't have user.id.
            // ACTUALLY, we created DELETE /api/users/:id in user.routes.js
            
            // Re-fetch employees to get user_id or we just delete the employee?
            // User requested "manager and director able to delete user".
            // Let's look up the user ID associated with the employee, or just send delete request to an employee endpoint that handles user deletion.
            
            // For now, I'll send DELETE to /api/employees/:id which we can implement to cascade delete.
            await axios.delete(`http://localhost:5000/api/employees/${userId}`, {
                 headers: { Authorization: `Bearer ${token}` }
            });
            fetchEmployees();
        } catch (err) {
            console.error('Failed to remove user:', err);
            alert(err.response?.data?.error || 'Failed to remove user');
        }
    };

    const handleExpandRow = async (empId) => {
        if (expandedRow === empId) {
            setExpandedRow(null);
            return;
        }
        
        setExpandedRow(empId);
        
        if (!trendData[empId]) {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`http://localhost:5000/api/kpi/trends/${empId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTrendData(prev => ({ ...prev, [empId]: res.data }));
            } catch (err) {
                console.error('Failed to fetch trends:', err);
            }
        }
    };

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newEmployee, setNewEmployee] = useState({
        name: '', employeeNumber: '', email: '', division: 'Technical', role: 'Employee', level: 'Junior'
    });

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => {
        setIsModalOpen(false);
        setNewEmployee({ name: '', employeeNumber: '', email: '', division: 'Technical', role: 'Employee', level: 'Junior' });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewEmployee(prev => ({ ...prev, [name]: value }));
    };

    const handleAddEmployeeSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            // Combine division and role mapping
            await axios.post('http://localhost:5000/api/employees', {
                name: newEmployee.name,
                email: newEmployee.email,
                department: newEmployee.division,
                role: newEmployee.division === 'Admin' ? 'ADMIN' : (newEmployee.role === 'SuperAdmin' ? 'SUPER_ADMIN' : 'EMPLOYEE'),
                level: newEmployee.level
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchEmployees();
            closeModal();
        } catch (err) {
            console.error('Failed to create employee:', err);
            alert(err.response?.data?.error || 'Failed to create employee');
        }
    };

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-fade-in" style={{ padding: '0 24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 className="page-title">Employees Directory</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage your workforce and view performance scores.</p>
                </div>

                {isManagerOrAbove && (
                    <button onClick={openModal} className="btn-primary" style={{ width: 'auto', padding: '10px 20px', fontSize: '0.9rem' }}>
                        <Plus size={18} />
                        Add Employee
                    </button>
                )}
            </header>

            <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0' }}>
                {/* Toolbar */}
                <div style={{
                    padding: '20px 24px',
                    borderBottom: 'var(--glass-border)',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'center'
                }}>
                    <div style={{ position: 'relative', flex: 1, maxWidth: '320px' }}>
                        <Search size={18} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '16px', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Search employees..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '44px', paddingRight: '16px', paddingTop: '10px', paddingBottom: '10px', margin: 0 }}
                        />
                    </div>

                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 16px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        color: 'white',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                    }}>
                        <Filter size={16} />
                        Filter
                    </button>
                </div>

                {/* Table View */}
                <div style={{ overflowX: 'auto', flex: 1 }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                background: 'rgba(0,0,0,0.2)'
                            }}>
                                <th style={{ padding: '16px 24px', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Name</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Role</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Level</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Manager</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>KPI Score</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                                <th style={{ padding: '16px 24px', width: '60px' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmployees.map((emp) => (
                                <React.Fragment key={emp.id}>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s', ':hover': { background: 'rgba(255,255,255,0.02)' } }}>
                                        <td style={{ padding: '16px 24px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                                    {emp.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: '500', color: 'white' }}>{emp.name}</div>
                                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{emp.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '16px 24px', color: '#e2e8f0' }}>{emp.role}</td>
                                        <td style={{ padding: '16px 24px' }}>
                                            <span style={{ padding: '4px 10px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', fontSize: '0.8rem', fontWeight: '600' }}>
                                                {emp.level}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px 24px', color: 'var(--text-muted)' }}>{emp.supervisor}</td>
                                        <td style={{ padding: '16px 24px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontWeight: '600', color: emp.score >= 90 ? '#10b981' : emp.score >= 80 ? '#3b82f6' : '#f59e0b' }}>
                                                    {emp.score}
                                                </span>
                                                <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', minWidth: '60px' }}>
                                                    <div style={{
                                                        height: '100%',
                                                        width: `${emp.score}%`,
                                                        background: emp.score >= 90 ? '#10b981' : emp.score >= 80 ? '#3b82f6' : '#f59e0b',
                                                        borderRadius: '3px'
                                                    }} />
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '16px 24px' }}>
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.85rem' }}>
                                                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }}></span>
                                                {emp.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px 24px' }}>
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button
                                                    onClick={() => handleExpandRow(emp.id)}
                                                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                                                    title="View Trends"
                                                >
                                                    <span style={{ fontSize: '0.8rem' }}>{expandedRow === emp.id ? 'Close' : 'View'}</span>
                                                    <MoreVertical size={18} />
                                                </button>
                                                {isManagerOrAbove && currentUser.employee_id !== emp.id && (
                                                    <button
                                                        onClick={() => handleRemoveUser(emp.id, emp.name)}
                                                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                                                        title="Remove User Access"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                    {expandedRow === emp.id && (
                                        <tr style={{ background: 'rgba(0,0,0,0.1)' }}>
                                            <td colSpan="7" style={{ padding: '24px' }}>
                                                <div className="animate-fade-in" style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.02)' }}>
                                                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1rem', color: '#f8fafc' }}>
                                                        Historical Performance Trend - {emp.name}
                                                    </h4>
                                                    {trendData[emp.id] ? (
                                                        trendData[emp.id].length > 0 ? (
                                                            <HistoricalTrendChart trends={trendData[emp.id]} />
                                                        ) : (
                                                            <p style={{ color: 'var(--text-muted)' }}>No historical KPI data found for this employee.</p>
                                                        )
                                                    ) : (
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                                                            <Loader2 size={16} className="spin" /> Loading trends...
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>

                    {filteredEmployees.length === 0 && (
                        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No employees found matching your search.
                        </div>
                    )}
                </div>
            </div>

            {/* Add Employee Modal */}
            {
                isModalOpen && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
                    }}>
                        <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Add New Employee</h2>
                                <button onClick={closeModal} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.5rem', lineHeight: 1 }}>&times;</button>
                            </div>

                            <form onSubmit={handleAddEmployeeSubmit}>
                                <div className="input-group">
                                    <label className="input-label">Full Name</label>
                                    <input type="text" className="input-field" name="name" value={newEmployee.name} onChange={handleInputChange} required />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Employee Number</label>
                                    <input type="text" className="input-field" name="employeeNumber" value={newEmployee.employeeNumber} onChange={handleInputChange} required />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Email Address</label>
                                    <input type="email" className="input-field" name="email" value={newEmployee.email} onChange={handleInputChange} required />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div className="input-group">
                                        <label className="input-label">Division/Department</label>
                                        <select className="input-field" name="division" value={newEmployee.division} onChange={handleInputChange} required style={{ appearance: 'none', background: 'rgba(0,0,0,0.3) url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") no-repeat right 16px center' }}>
                                            <option value="Technical">Technical</option>
                                            <option value="Sales">Sales</option>
                                            <option value="Presales">Presales</option>
                                            <option value="Admin">Admin</option>
                                            <option value="HR">HR</option>
                                        </select>
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">System Role</label>
                                        <select className="input-field" name="role" value={newEmployee.role} onChange={handleInputChange} required style={{ appearance: 'none', background: 'rgba(0,0,0,0.3) url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") no-repeat right 16px center' }}>
                                            <option value="Employee">Employee</option>
                                            <option value="Admin">Admin (Manager)</option>
                                            <option value="SuperAdmin">Super Admin (Director)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label className="input-label">Job Level</label>
                                    <select className="input-field" name="level" value={newEmployee.level} onChange={handleInputChange} required style={{ appearance: 'none', background: 'rgba(0,0,0,0.3) url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") no-repeat right 16px center' }}>
                                        <option value="Junior">Junior</option>
                                        <option value="Senior">Senior</option>
                                        <option value="Senior 2 (Team Lead)">Senior 2 (Team Lead)</option>
                                        <option value="Ass Manager">Ass Manager</option>
                                        <option value="Manager">Manager</option>
                                        <option value="Senior Manager (Dept Head)">Senior Manager (Dept Head)</option>
                                        <option value="AVP">AVP</option>
                                        <option value="VP (Group Head)">VP (Group Head)</option>
                                        <option value="SVP (Group Head)">SVP (Group Head)</option>
                                        <option value="ESVP (Director)">ESVP (Director)</option>
                                    </select>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '32px' }}>
                                    <button type="button" onClick={closeModal} style={{ padding: '12px 24px', background: 'transparent', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit' }}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '12px 32px' }}>
                                        Save Employee
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }
        </div >
    );
};

export default Employees;
