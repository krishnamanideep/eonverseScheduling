import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function CallSheetCreate() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const preselectedDayId = searchParams.get('shootDayId') || '';
    const { shootDays, addCallSheet, getSceneById, getCastById, getLocationById, crew } = useApp();

    const [shootDayId, setShootDayId] = useState(preselectedDayId);
    const selectedDay = shootDays.find(d => d.id === shootDayId);

    // Auto-populate cast from scenes
    const dayCastIds = useMemo(() => {
        if (!selectedDay) return [];
        const ids = new Set();
        selectedDay.scenes.forEach(sid => {
            const sc = getSceneById(sid);
            if (sc) sc.cast.forEach(cid => ids.add(cid));
        });
        return [...ids];
    }, [selectedDay, getSceneById]);

    const [generalCallTime, setGeneralCallTime] = useState(selectedDay?.callTime || '06:00');
    const [castCalls, setCastCalls] = useState([]);
    const [crewCalls, setCrewCalls] = useState([]);
    const [notes, setNotes] = useState('');
    const [advanceSchedule, setAdvanceSchedule] = useState('');

    // Auto-populate when day changes
    const populateFromDay = (dayId) => {
        setShootDayId(dayId);
        const day = shootDays.find(d => d.id === dayId);
        if (!day) return;
        setGeneralCallTime(day.callTime);

        // Generate cast calls
        const ids = new Set();
        day.scenes.forEach(sid => {
            const sc = getSceneById(sid);
            if (sc) sc.cast.forEach(cid => ids.add(cid));
        });
        setCastCalls([...ids].map(cid => ({
            castId: cid, callTime: day.callTime,
            muCallTime: '', onSetTime: '', status: 'Pending', notes: '',
        })));

        // Generate crew calls by department
        const depts = [...new Set(crew.map(c => c.department))];
        setCrewCalls(depts.map(dept => ({ department: dept, callTime: day.callTime })));
    };

    const updateCastCall = (idx, field, value) => {
        setCastCalls(prev => prev.map((cc, i) => i === idx ? { ...cc, [field]: value } : cc));
    };

    const updateCrewCall = (idx, field, value) => {
        setCrewCalls(prev => prev.map((cc, i) => i === idx ? { ...cc, [field]: value } : cc));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!shootDayId) return;
        addCallSheet({
            shootDayId, status: 'Draft',
            createdAt: new Date().toISOString().split('T')[0],
            generalCallTime, castCalls, crewCalls, notes, advanceSchedule,
        });
        navigate('/call-sheets');
    };

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left" style={{ flexDirection: 'row', alignItems: 'center', gap: 'var(--space-4)' }}>
                    <button className="btn btn-icon btn-ghost" onClick={() => navigate('/call-sheets')}>{Icons.back}</button>
                    <div>
                        <h1 className="page-title">New Call Sheet</h1>
                        <p className="page-subtitle">Generate a call sheet for distribution</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxWidth: 900 }}>
                    {/* Shoot Day Selection */}
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Select Shoot Day</h3>
                        </div>
                        <div className="card-body">
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Shoot Day *</label>
                                    <select className="form-select" value={shootDayId} onChange={e => populateFromDay(e.target.value)} required>
                                        <option value="">Select a shoot day...</option>
                                        {shootDays.map(d => {
                                            const loc = getLocationById(d.location);
                                            return (
                                                <option key={d.id} value={d.id}>
                                                    Day {d.dayNumber} — {new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} — {loc?.name || 'TBD'}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">General Call Time</label>
                                    <input className="form-input" type="time" value={generalCallTime} onChange={e => setGeneralCallTime(e.target.value)} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cast Calls */}
                    {castCalls.length > 0 && (
                        <div className="card">
                            <div className="card-header">
                                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Cast Calls ({castCalls.length})</h3>
                            </div>
                            <div className="card-body">
                                <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
                                    <table className="data-table">
                                        <thead>
                                            <tr>
                                                <th>Cast Member</th>
                                                <th>Call Time</th>
                                                <th>MU/Hair</th>
                                                <th>On Set</th>
                                                <th>Status</th>
                                                <th>Notes</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {castCalls.map((cc, idx) => {
                                                const castMember = getCastById(cc.castId);
                                                return (
                                                    <tr key={idx}>
                                                        <td>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                                                <div className="avatar avatar-sm" style={{ background: castMember?.color }}>{castMember?.avatar}</div>
                                                                <div>
                                                                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{castMember?.name}</div>
                                                                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{castMember?.role}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td><input className="form-input" type="time" value={cc.callTime} onChange={e => updateCastCall(idx, 'callTime', e.target.value)} style={{ width: 100 }} /></td>
                                                        <td><input className="form-input" type="time" value={cc.muCallTime} onChange={e => updateCastCall(idx, 'muCallTime', e.target.value)} style={{ width: 100 }} /></td>
                                                        <td><input className="form-input" type="time" value={cc.onSetTime} onChange={e => updateCastCall(idx, 'onSetTime', e.target.value)} style={{ width: 100 }} /></td>
                                                        <td>
                                                            <select className="form-select" value={cc.status} onChange={e => updateCastCall(idx, 'status', e.target.value)} style={{ width: 110, padding: '4px 28px 4px 8px' }}>
                                                                <option>Pending</option>
                                                                <option>Confirmed</option>
                                                                <option>Will Notify</option>
                                                            </select>
                                                        </td>
                                                        <td><input className="form-input" value={cc.notes} onChange={e => updateCastCall(idx, 'notes', e.target.value)} placeholder="Notes..." style={{ width: 140 }} /></td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Crew Calls */}
                    {crewCalls.length > 0 && (
                        <div className="card">
                            <div className="card-header">
                                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Crew Department Calls ({crewCalls.length})</h3>
                            </div>
                            <div className="card-body">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                                    {crewCalls.map((cc, idx) => (
                                        <div key={idx} style={{
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            padding: 'var(--space-3)', background: 'var(--color-gray-50)', borderRadius: 'var(--radius-lg)',
                                        }}>
                                            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{cc.department}</span>
                                            <input className="form-input" type="time" value={cc.callTime} onChange={e => updateCrewCall(idx, 'callTime', e.target.value)} style={{ width: 100 }} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Notes */}
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Additional Info</h3>
                        </div>
                        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div className="form-group">
                                <label className="form-label">Notes</label>
                                <textarea className="form-textarea" value={notes} onChange={e => setNotes(e.target.value)} placeholder="General notes for the call sheet..." />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Advance Schedule</label>
                                <input className="form-input" value={advanceSchedule} onChange={e => setAdvanceSchedule(e.target.value)} placeholder="What's coming next day..." />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/call-sheets')}>Cancel</button>
                        <button type="submit" className="btn btn-primary btn-lg">{Icons.callSheet} <span>Create Call Sheet</span></button>
                    </div>
                </div>
            </form>
        </div>
    );
}
