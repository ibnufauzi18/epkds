import { useState } from 'react';
import { UploadCloud, CheckCircle2, FileUp, AlertCircle } from 'lucide-react';

const KpiUpload = () => {
    const [period, setPeriod] = useState('2026-Q1');
    const [file, setFile] = useState(null);
    const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setUploadStatus('idle');
        }
    };

    const handleUpload = (e) => {
        e.preventDefault();
        if (!file) return;

        setUploadStatus('uploading');

        // Simulate API call for file upload
        setTimeout(() => {
            // In a real scenario, we'd use FormData and axios.post to /api/kpi/upload
            setUploadStatus('success');
            setFile(null);
        }, 1500);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '0 24px', maxWidth: '800px', margin: '0 auto' }}>
            <header className="page-header" style={{ textAlign: 'center', marginTop: '40px' }}>
                <h1 className="page-title">Bulk KPI Upload</h1>
                <p style={{ color: 'var(--text-muted)' }}>Upload an Excel or CSV file to batch insert KPI records.</p>
            </header>

            <div className="glass-card" style={{ padding: '40px' }}>

                {uploadStatus === 'success' && (
                    <div className="animate-fade-in" style={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        padding: '20px',
                        borderRadius: '12px',
                        marginBottom: '32px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '16px'
                    }}>
                        <CheckCircle2 color="#10b981" size={24} style={{ flexShrink: 0 }} />
                        <div>
                            <h4 style={{ color: '#10b981', margin: '0 0 8px 0', fontSize: '1rem' }}>Upload Successful</h4>
                            <p style={{ color: '#a7f3d0', margin: 0, fontSize: '0.9rem' }}>
                                Successfully processed 45 KPI records for {period}. The dashboard has been updated.
                            </p>
                        </div>
                    </div>
                )}

                <form onSubmit={handleUpload}>
                    <div className="input-group" style={{ marginBottom: '32px' }}>
                        <label className="input-label" style={{ marginBottom: '12px' }}>Select Evaluation Period</label>
                        <select
                            className="input-field"
                            value={period}
                            onChange={(e) => setPeriod(e.target.value)}
                            style={{ appearance: 'none', background: 'rgba(0,0,0,0.3) url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") no-repeat right 16px center' }}
                        >
                            <option value="2025-Q3">Q3 2025</option>
                            <option value="2025-Q4">Q4 2025</option>
                            <option value="2026-Q1">Q1 2026</option>
                            <option value="2026-Q2">Q2 2026</option>
                        </select>
                    </div>

                    <div style={{ marginBottom: '32px' }}>
                        <label className="input-label" style={{ marginBottom: '12px' }}>Upload Data File</label>

                        <div style={{
                            border: `2px dashed ${file ? '#6366f1' : 'var(--border-color)'}`,
                            background: file ? 'rgba(99, 102, 241, 0.05)' : 'rgba(0, 0, 0, 0.2)',
                            borderRadius: '16px',
                            padding: '48px 24px',
                            textAlign: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                            onMouseOver={(e) => {
                                if (!file) {
                                    e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.5)';
                                    e.currentTarget.style.background = 'rgba(99, 102, 241, 0.05)';
                                }
                            }}
                            onMouseOut={(e) => {
                                if (!file) {
                                    e.currentTarget.style.borderColor = 'var(--border-color)';
                                    e.currentTarget.style.background = 'rgba(0, 0, 0, 0.2)';
                                }
                            }}
                        >
                            <input
                                type="file"
                                accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                                onChange={handleFileChange}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    opacity: 0,
                                    cursor: 'pointer'
                                }}
                            />

                            {!file ? (
                                <>
                                    <div style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: '50%',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 16px'
                                    }}>
                                        <UploadCloud size={32} color="#94a3b8" />
                                    </div>
                                    <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: '500' }}>Click or drag file to this area</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>Supports .xlsx, .xls, and .csv formats</p>
                                </>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <FileUp size={48} color="#6366f1" style={{ marginBottom: '16px' }} />
                                    <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: '500', color: '#818cf8' }}>{file.name}</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>{(file.size / 1024).toFixed(2)} KB</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end', marginTop: '40px' }}>
                        <button
                            type="button"
                            onClick={() => { setFile(null); setUploadStatus('idle'); }}
                            style={{
                                padding: '12px 24px',
                                background: 'transparent',
                                border: '1px solid var(--border-color)',
                                color: 'white',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                                fontWeight: '500'
                            }}
                            disabled={uploadStatus === 'uploading'}
                        >
                            Cancel
                        </button>
                        <button
                            type="sumbit"
                            className="btn-primary"
                            style={{ width: 'auto', minWidth: '160px', opacity: !file || uploadStatus === 'uploading' ? 0.5 : 1 }}
                            disabled={!file || uploadStatus === 'uploading'}
                        >
                            {uploadStatus === 'uploading' ? 'Processing...' : 'Upload Data'}
                        </button>
                    </div>
                </form>

                <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '12px' }}>
                    <AlertCircle size={20} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.85rem' }}>
                        Ensure your uploaded file matches the standard template format. Required columns: EmployeeID, KpiCode, ActualScore. Missing or invalid data will be skipped during processing.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default KpiUpload;
