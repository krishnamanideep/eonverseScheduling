import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function CallSheetPreview() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getCallSheetById, getShootDayById, getSceneById, getCastById, getLocationById, updateCallSheet, project, crew } = useApp();

    const cs = getCallSheetById(id);
    const [showShareModal, setShowShareModal] = useState(false);

    if (!cs) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">{Icons.callSheet}</div>
                <h3>Call Sheet not found</h3>
                <button className="btn btn-primary" onClick={() => navigate('/call-sheets')}>{Icons.back} Back</button>
            </div>
        );
    }

    const day = getShootDayById(cs.shootDayId);
    const loc = day ? getLocationById(day.location) : null;
    const dayScenes = day ? day.scenes.map(sid => getSceneById(sid)).filter(Boolean) : [];
    const dateStr = day ? new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A';

    const handleSend = () => {
        updateCallSheet({ ...cs, status: 'Sent' });
        setShowShareModal(false);
    };

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left" style={{ flexDirection: 'row', alignItems: 'center', gap: 'var(--space-4)' }}>
                    <button className="btn btn-icon btn-ghost" onClick={() => navigate('/call-sheets')}>{Icons.back}</button>
                    <div>
                        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                            Call Sheet — Day {day?.dayNumber || '?'}
                            <span className={`badge badge-dot ${cs.status === 'Sent' ? 'badge-success' : 'badge-warning'}`}>{cs.status}</span>
                        </h1>
                        <p className="page-subtitle">{dateStr}</p>
                    </div>
                </div>
                <div className="page-actions">
                    <button className="btn btn-secondary" onClick={() => window.print()}>{Icons.printer} Print</button>
                    <button className="btn btn-secondary" onClick={() => { }}>{Icons.download} Export PDF</button>
                    <button className="btn btn-primary" onClick={() => setShowShareModal(true)}>{Icons.send} Share / Send</button>
                </div>
            </div>

            {/* Print-ready Call Sheet */}
            <div className="callsheet-print">
                {/* Header */}
                <div className="callsheet-print-header">
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>EONVERSE PRODUCTIONS</div>
                    <div className="callsheet-print-title">{project.name}</div>
                    <div className="callsheet-print-subtitle">{project.type} • Directed by {project.director}</div>
                    <div style={{ marginTop: 'var(--space-3)', display: 'flex', justifyContent: 'center', gap: 'var(--space-6)', fontSize: 'var(--text-sm)' }}>
                        <span><strong>Shoot Day:</strong> {day?.dayNumber}</span>
                        <span><strong>Date:</strong> {dateStr}</span>
                        <span><strong>General Call:</strong> {cs.generalCallTime}</span>
                    </div>
                </div>

                {/* Production Info */}
                <div className="callsheet-print-section">
                    <div className="callsheet-print-section-title">Production Information</div>
                    <div className="callsheet-info-grid">
                        <div className="callsheet-info-item">
                            <span className="callsheet-info-label">Location</span>
                            <span className="callsheet-info-value">{loc?.name || 'TBD'}</span>
                            {loc && <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{loc.address}</span>}
                        </div>
                        <div className="callsheet-info-item">
                            <span className="callsheet-info-label">Call Time</span>
                            <span className="callsheet-info-value">{day?.callTime || 'TBD'}</span>
                        </div>
                        <div className="callsheet-info-item">
                            <span className="callsheet-info-label">Wrap Time (est.)</span>
                            <span className="callsheet-info-value">{day?.wrapTime || 'TBD'}</span>
                        </div>
                        <div className="callsheet-info-item">
                            <span className="callsheet-info-label">Weather</span>
                            <span className="callsheet-info-value">{day?.weather || 'N/A'}</span>
                        </div>
                        <div className="callsheet-info-item">
                            <span className="callsheet-info-label">Nearest Hospital</span>
                            <span className="callsheet-info-value">{day?.hospital || 'N/A'}</span>
                        </div>
                        <div className="callsheet-info-item">
                            <span className="callsheet-info-label">Parking</span>
                            <span className="callsheet-info-value">{day?.parking || 'N/A'}</span>
                        </div>
                    </div>
                </div>

                {/* Scenes */}
                <div className="callsheet-print-section">
                    <div className="callsheet-print-section-title">Schedule of Scenes</div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Scene</th>
                                <th>D/N</th>
                                <th>INT/EXT</th>
                                <th>Location</th>
                                <th>Description</th>
                                <th>Pages</th>
                                <th>Cast</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dayScenes.map(sc => {
                                const scLoc = getLocationById(sc.location);
                                return (
                                    <tr key={sc.id}>
                                        <td style={{ fontWeight: 'var(--font-bold)' }}>{sc.sceneNumber}</td>
                                        <td>{sc.dayNight}</td>
                                        <td>{sc.intExt}</td>
                                        <td>{scLoc?.name || '—'}</td>
                                        <td style={{ maxWidth: 250 }}>{sc.description}</td>
                                        <td>{sc.pages}</td>
                                        <td>
                                            {sc.cast.map(cid => getCastById(cid)?.name).filter(Boolean).join(', ')}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Cast Calls */}
                <div className="callsheet-print-section">
                    <div className="callsheet-print-section-title">Cast</div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Actor</th>
                                <th>Character</th>
                                <th>Call Time</th>
                                <th>MU/Hair</th>
                                <th>On Set</th>
                                <th>Status</th>
                                <th>Notes</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cs.castCalls.map((cc, idx) => {
                                const member = getCastById(cc.castId);
                                return (
                                    <tr key={idx}>
                                        <td style={{ fontWeight: 'var(--font-medium)' }}>{member?.name || '—'}</td>
                                        <td>{member?.role || '—'}</td>
                                        <td style={{ fontWeight: 'var(--font-bold)' }}>{cc.callTime}</td>
                                        <td>{cc.muCallTime || '—'}</td>
                                        <td>{cc.onSetTime || '—'}</td>
                                        <td>
                                            <span className={`badge badge-dot ${cc.status === 'Confirmed' ? 'badge-success' : 'badge-warning'}`}>{cc.status}</span>
                                        </td>
                                        <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{cc.notes || '—'}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Crew Calls */}
                <div className="callsheet-print-section">
                    <div className="callsheet-print-section-title">Crew Department Calls</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
                        {cs.crewCalls.map((cc, idx) => (
                            <div key={idx} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: 'var(--space-2) var(--space-3)',
                                background: 'var(--color-gray-50)', borderRadius: 'var(--radius-md)',
                            }}>
                                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{cc.department}</span>
                                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)' }}>{cc.callTime}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Notes */}
                {cs.notes && (
                    <div className="callsheet-print-section">
                        <div className="callsheet-print-section-title">Notes</div>
                        <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>{cs.notes}</p>
                    </div>
                )}

                {/* Advance Schedule */}
                {cs.advanceSchedule && (
                    <div className="callsheet-print-section" style={{ background: 'var(--color-primary-lighter)' }}>
                        <div className="callsheet-print-section-title" style={{ borderColor: 'transparent' }}>Advance Schedule</div>
                        <p style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{cs.advanceSchedule}</p>
                    </div>
                )}

                {/* Footer */}
                <div style={{
                    padding: 'var(--space-4) var(--space-6)',
                    textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)',
                    borderTop: '2px solid var(--color-primary)',
                }}>
                    Generated by EONVERSE Scheduling • {project.name} • {new Date().toLocaleDateString()}
                </div>
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <ShareModal cs={cs} day={day} onClose={() => setShowShareModal(false)} onSend={handleSend} />
            )}
        </div>
    );
}

function ShareModal({ cs, day, onClose, onSend }) {
    const [method, setMethod] = useState('email');
    const [emails, setEmails] = useState('');
    const [copied, setCopied] = useState(false);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Share Call Sheet</h2>
                    <button className="btn btn-icon btn-ghost" onClick={onClose}>{Icons.close}</button>
                </div>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div className="toggle-group" style={{ alignSelf: 'center' }}>
                        <button className={`toggle-option ${method === 'email' ? 'active' : ''}`} onClick={() => setMethod('email')}>
                            {Icons.mail} Email
                        </button>
                        <button className={`toggle-option ${method === 'link' ? 'active' : ''}`} onClick={() => setMethod('link')}>
                            {Icons.link} Copy Link
                        </button>
                    </div>

                    {method === 'email' ? (
                        <div className="form-group">
                            <label className="form-label">Send to (comma-separated emails)</label>
                            <textarea className="form-textarea" value={emails} onChange={e => setEmails(e.target.value)} placeholder="actor@email.com, dp@email.com, ad@email.com" style={{ minHeight: 60 }} />
                            <span className="form-sublabel">Call sheet PDF will be attached to the email.</span>
                        </div>
                    ) : (
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                            padding: 'var(--space-3)', background: 'var(--color-gray-50)',
                            borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)',
                        }}>
                            <span style={{ flex: 1, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {window.location.href}
                            </span>
                            <button className="btn btn-sm btn-secondary" onClick={handleCopyLink}>
                                {copied ? Icons.check : Icons.copy} {copied ? 'Copied!' : 'Copy'}
                            </button>
                        </div>
                    )}

                    <div style={{ padding: 'var(--space-3)', background: 'var(--color-primary-lighter)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)' }}>
                        <strong>Day {day?.dayNumber}</strong> — {day ? new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A'} • {cs.castCalls.length} cast • {cs.crewCalls.length} departments
                    </div>
                </div>
                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
                    <button className="btn btn-primary" onClick={onSend}>
                        {Icons.send} {method === 'email' ? 'Send Call Sheet' : 'Mark as Sent'}
                    </button>
                </div>
            </div>
        </div>
    );
}
