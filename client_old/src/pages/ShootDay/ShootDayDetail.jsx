import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function ShootDayDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getShootDayById, updateShootDay, deleteShootDay, getSceneById, getLocationById, getCastById, callSheets } = useApp();

    const day = getShootDayById(id);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState(day ? { ...day } : {});

    if (!day) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">{Icons.shootDay}</div>
                <h3>Shoot Day not found</h3>
                <button className="btn btn-primary" onClick={() => navigate('/shoot-days')}>{Icons.back} Back</button>
            </div>
        );
    }

    const loc = getLocationById(day.location);
    const dayScenes = day.scenes.map(sid => getSceneById(sid)).filter(Boolean);
    const totalPages = dayScenes.reduce((s, sc) => s + sc.pages, 0);
    const totalDuration = dayScenes.reduce((s, sc) => s + sc.estimatedDuration, 0);
    const dateStr = new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const relatedCS = callSheets.filter(cs => cs.shootDayId === day.id);

    // Collect all cast for this day
    const allCastIds = new Set();
    dayScenes.forEach(sc => sc.cast.forEach(cid => allCastIds.add(cid)));
    const allCast = [...allCastIds].map(cid => getCastById(cid)).filter(Boolean);

    const handleSave = () => { updateShootDay(form); setEditing(false); };
    const handleDelete = () => { if (confirm('Delete this shoot day?')) { deleteShootDay(day.id); navigate('/shoot-days'); } };

    const moveScene = (idx, dir) => {
        const scenes = [...day.scenes];
        const newIdx = idx + dir;
        if (newIdx < 0 || newIdx >= scenes.length) return;
        [scenes[idx], scenes[newIdx]] = [scenes[newIdx], scenes[idx]];
        updateShootDay({ ...day, scenes });
    };

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left" style={{ flexDirection: 'row', alignItems: 'center', gap: 'var(--space-4)' }}>
                    <button className="btn btn-icon btn-ghost" onClick={() => navigate('/shoot-days')}>{Icons.back}</button>
                    <div>
                        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                            Shoot Day {day.dayNumber}
                            <span className={`badge badge-dot ${day.status === 'Completed' ? 'badge-success' : day.status === 'Scheduled' ? 'badge-primary' : 'badge-secondary'}`}>
                                {day.status}
                            </span>
                        </h1>
                        <p className="page-subtitle">{dateStr} • {loc?.name || 'TBD'}</p>
                    </div>
                </div>
                <div className="page-actions">
                    {editing ? (
                        <>
                            <button className="btn btn-secondary" onClick={() => { setForm({ ...day }); setEditing(false); }}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleSave}>{Icons.check} Save</button>
                        </>
                    ) : (
                        <>
                            <button className="btn btn-secondary" onClick={() => navigate(`/call-sheets/new?shootDayId=${day.id}`)}>{Icons.callSheet} Generate Call Sheet</button>
                            <button className="btn btn-secondary" onClick={() => setEditing(true)}>{Icons.edit} Edit</button>
                            <button className="btn btn-danger" onClick={handleDelete}>{Icons.trash}</button>
                        </>
                    )}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    {/* Day Overview */}
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Day Overview</h3>
                        </div>
                        <div className="card-body">
                            {editing ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                    <div className="form-row-3">
                                        <div className="form-group">
                                            <label className="form-label">Call Time</label>
                                            <input className="form-input" type="time" value={form.callTime} onChange={e => setForm(f => ({ ...f, callTime: e.target.value }))} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Wrap Time</label>
                                            <input className="form-input" type="time" value={form.wrapTime} onChange={e => setForm(f => ({ ...f, wrapTime: e.target.value }))} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Status</label>
                                            <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                                                <option>Completed</option><option>Scheduled</option><option>Not Started</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Weather</label>
                                            <input className="form-input" value={form.weather} onChange={e => setForm(f => ({ ...f, weather: e.target.value }))} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Hospital</label>
                                            <input className="form-input" value={form.hospital} onChange={e => setForm(f => ({ ...f, hospital: e.target.value }))} />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Parking</label>
                                        <input className="form-input" value={form.parking} onChange={e => setForm(f => ({ ...f, parking: e.target.value }))} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Notes</label>
                                        <textarea className="form-textarea" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Call Time</div>
                                            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)', marginTop: 4 }}>{day.callTime}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Wrap Time</div>
                                            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)', marginTop: 4 }}>{day.wrapTime}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Total Pages</div>
                                            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)', marginTop: 4 }}>{totalPages}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Est. Duration</div>
                                            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)', marginTop: 4 }}>{Math.floor(totalDuration / 60)}h {totalDuration % 60}m</div>
                                        </div>
                                    </div>
                                    {day.weather && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                                            {Icons.sun} Weather: {day.weather}
                                        </div>
                                    )}
                                    {day.notes && (
                                        <div style={{ padding: 'var(--space-3)', background: 'var(--color-primary-lighter)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)', color: 'var(--color-primary-dark)', marginTop: 'var(--space-2)' }}>
                                            {day.notes}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    {/* Scenes for this Day */}
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Scenes ({dayScenes.length})</h3>
                            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Drag to reorder</span>
                        </div>
                        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            {dayScenes.map((scene, idx) => {
                                const sceneLoc = getLocationById(scene.location);
                                const sceneCast = scene.cast.map(cid => getCastById(cid)).filter(Boolean);
                                return (
                                    <div key={scene.id} style={{
                                        display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                                        padding: 'var(--space-3)', background: 'var(--color-gray-25)',
                                        borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color-light)',
                                    }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                            <button className="btn btn-icon btn-ghost btn-sm" disabled={idx === 0} onClick={() => moveScene(idx, -1)}>{Icons.arrowUp}</button>
                                            <button className="btn btn-icon btn-ghost btn-sm" disabled={idx === dayScenes.length - 1} onClick={() => moveScene(idx, 1)}>{Icons.arrowDown}</button>
                                        </div>
                                        <div className={`scene-strip ${scene.intExt.toLowerCase()}-${scene.dayNight.toLowerCase()}`} style={{ flex: 1 }} onClick={() => navigate(`/scenes/${scene.id}`)}>
                                            <div className="scene-strip-number">{scene.sceneNumber}</div>
                                            <div className="scene-strip-body">
                                                <div className="scene-strip-info">
                                                    <span className="scene-strip-location">{scene.intExt}. {sceneLoc?.name || 'TBD'} — {scene.dayNight}</span>
                                                    <span className="scene-strip-desc">{scene.description.substring(0, 60)}</span>
                                                </div>
                                                <div className="scene-strip-meta">
                                                    <span>{scene.pages}pg</span>
                                                    <span>{scene.estimatedDuration}m</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="avatar-group">
                                            {sceneCast.slice(0, 3).map(c => (
                                                <div key={c.id} className="avatar avatar-sm" style={{ background: c.color }} title={c.name}>{c.avatar}</div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                            {dayScenes.length === 0 && (
                                <div className="empty-state" style={{ padding: 'var(--space-8)' }}>
                                    <p>No scenes assigned. Go to Schedule to assign scenes.</p>
                                    <button className="btn btn-primary" onClick={() => navigate('/schedule')}>{Icons.schedule} Go to Schedule</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Side Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Cast ({allCast.length})</h3>
                        </div>
                        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {allCast.map(c => (
                                <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                    <div className="avatar" style={{ background: c.color }}>{c.avatar}</div>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{c.name}</div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{c.role}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Location</h3>
                        </div>
                        <div className="card-body">
                            {loc ? (
                                <div>
                                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>{loc.name}</div>
                                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: 2 }}>{loc.address}</div>
                                    {loc.notes && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 4 }}>{loc.notes}</div>}
                                </div>
                            ) : <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>TBD</span>}
                        </div>
                    </div>

                    {day.hospital && (
                        <div className="card">
                            <div className="card-header">
                                <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Emergency</h3>
                            </div>
                            <div className="card-body">
                                <div style={{ fontSize: 'var(--text-sm)' }}>{day.hospital}</div>
                            </div>
                        </div>
                    )}

                    {day.parking && (
                        <div className="card">
                            <div className="card-header">
                                <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Parking</h3>
                            </div>
                            <div className="card-body">
                                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{day.parking}</div>
                            </div>
                        </div>
                    )}

                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Call Sheets</h3>
                        </div>
                        <div className="card-body">
                            {relatedCS.length > 0 ? relatedCS.map(cs => (
                                <div key={cs.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}
                                    onClick={() => navigate(`/call-sheets/${cs.id}`)}>
                                    <div style={{ color: 'var(--text-tertiary)', width: 16, height: 16 }}>{Icons.callSheet}</div>
                                    <span style={{ fontSize: 'var(--text-sm)' }}>Call Sheet</span>
                                    <span className={`badge badge-dot ${cs.status === 'Sent' ? 'badge-success' : 'badge-warning'}`}>{cs.status}</span>
                                </div>
                            )) : (
                                <button className="btn btn-sm btn-primary" onClick={() => navigate(`/call-sheets/new?shootDayId=${day.id}`)}>
                                    {Icons.plus} Generate Call Sheet
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
