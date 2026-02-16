import { useNavigate } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function CallSheetList() {
    const { callSheets, getShootDayById, getLocationById, shootDays } = useApp();
    const navigate = useNavigate();

    const sorted = [...callSheets].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left">
                    <h1 className="page-title">Call Sheets</h1>
                    <p className="page-subtitle">{callSheets.length} call sheets</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-primary" onClick={() => navigate('/call-sheets/new')}>{Icons.plus} New Call Sheet</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 'var(--space-4)' }} className="stagger-children">
                {sorted.map(cs => {
                    const day = getShootDayById(cs.shootDayId);
                    const loc = day ? getLocationById(day.location) : null;
                    const dateStr = day ? new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : 'N/A';

                    return (
                        <div key={cs.id} className="card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/call-sheets/${cs.id}`)}>
                            <div className="card-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: 'var(--radius-lg)',
                                        background: cs.status === 'Sent' ? 'var(--color-success-light)' : 'var(--color-warning-light)',
                                        color: cs.status === 'Sent' ? 'var(--color-success-dark)' : 'var(--color-warning-dark)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        {cs.status === 'Sent' ? Icons.check : Icons.edit}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>
                                            Day {day?.dayNumber || '?'} Call Sheet
                                        </div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{dateStr}</div>
                                    </div>
                                </div>
                                <span className={`badge badge-dot ${cs.status === 'Sent' ? 'badge-success' : 'badge-warning'}`}>{cs.status}</span>
                            </div>
                            <div className="card-body">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{cs.generalCallTime}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>General Call</div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{cs.castCalls.length}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Cast Calls</div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{cs.crewCalls.length}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Departments</div>
                                    </div>
                                </div>
                                {loc && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                                        <span style={{ width: 14, height: 14, color: 'var(--text-tertiary)' }}>{Icons.location}</span>
                                        {loc.name}
                                    </div>
                                )}
                            </div>
                            <div className="card-footer">
                                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Created {cs.createdAt}</span>
                                <button className="btn btn-sm btn-secondary" onClick={e => { e.stopPropagation(); navigate(`/call-sheets/${cs.id}`); }}>{Icons.eye} View</button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {sorted.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon">{Icons.callSheet}</div>
                    <h3>No call sheets yet</h3>
                    <p>Generate call sheets from shoot days to share with your cast and crew.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/call-sheets/new')}>{Icons.plus} Create Call Sheet</button>
                </div>
            )}
        </div>
    );
}
