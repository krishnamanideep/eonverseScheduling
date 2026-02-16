import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function SceneDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getSceneById, updateScene, deleteScene, locations, cast, getLocationById, getCastById, shootDays } = useApp();

    const scene = getSceneById(id);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState(scene ? { ...scene } : {});
    const [propInput, setPropInput] = useState('');
    const [wardrobeInput, setWardrobeInput] = useState('');

    if (!scene) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">{Icons.scenes}</div>
                <h3>Scene not found</h3>
                <p>The scene you're looking for doesn't exist.</p>
                <button className="btn btn-primary" onClick={() => navigate('/scenes')}>{Icons.back} Back to Scenes</button>
            </div>
        );
    }

    const loc = getLocationById(scene.location);
    const sceneCast = scene.cast.map(cid => getCastById(cid)).filter(Boolean);
    const relatedDays = shootDays.filter(d => d.scenes.includes(scene.id));

    const handleSave = () => {
        updateScene(form);
        setEditing(false);
    };

    const handleDelete = () => {
        if (confirm('Delete this scene?')) {
            deleteScene(scene.id);
            navigate('/scenes');
        }
    };

    const toggleCast = (cid) => {
        setForm(f => ({
            ...f,
            cast: f.cast.includes(cid) ? f.cast.filter(c => c !== cid) : [...f.cast, cid]
        }));
    };

    const addTag = (field, value, setter) => {
        if (value.trim()) {
            setForm(f => ({ ...f, [field]: [...f[field], value.trim()] }));
            setter('');
        }
    };

    const removeTag = (field, idx) => {
        setForm(f => ({ ...f, [field]: f[field].filter((_, i) => i !== idx) }));
    };

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left" style={{ flexDirection: 'row', alignItems: 'center', gap: 'var(--space-4)' }}>
                    <button className="btn btn-icon btn-ghost" onClick={() => navigate('/scenes')}>{Icons.back}</button>
                    <div>
                        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                            Scene {scene.sceneNumber}
                            <span className={`badge badge-dot ${scene.status === 'Completed' ? 'badge-success' : scene.status === 'Scheduled' ? 'badge-primary' : 'badge-secondary'}`}>
                                {scene.status}
                            </span>
                        </h1>
                        <p className="page-subtitle">{scene.intExt}. {loc?.name || 'TBD'} — {scene.dayNight}</p>
                    </div>
                </div>
                <div className="page-actions">
                    {editing ? (
                        <>
                            <button className="btn btn-secondary" onClick={() => { setForm({ ...scene }); setEditing(false); }}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleSave}>{Icons.check} Save Changes</button>
                        </>
                    ) : (
                        <>
                            <button className="btn btn-secondary" onClick={() => setEditing(true)}>{Icons.edit} Edit</button>
                            <button className="btn btn-danger" onClick={handleDelete}>{Icons.trash} Delete</button>
                        </>
                    )}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)' }}>
                {/* Main Content */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    {/* Scene Header Card */}
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Scene Breakdown</h3>
                            <div className={`scene-strip ${scene.intExt.toLowerCase()}-${scene.dayNight.toLowerCase()}`} style={{ padding: '4px 12px', cursor: 'default' }}>
                                {scene.intExt} / {scene.dayNight} • {scene.pages} pgs
                            </div>
                        </div>
                        <div className="card-body">
                            {editing ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                    <div className="form-row-3">
                                        <div className="form-group">
                                            <label className="form-label">Scene #</label>
                                            <input className="form-input" value={form.sceneNumber} onChange={e => setForm(f => ({ ...f, sceneNumber: e.target.value }))} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">INT/EXT</label>
                                            <select className="form-select" value={form.intExt} onChange={e => setForm(f => ({ ...f, intExt: e.target.value }))}>
                                                <option value="INT">INT</option>
                                                <option value="EXT">EXT</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Day/Night</label>
                                            <select className="form-select" value={form.dayNight} onChange={e => setForm(f => ({ ...f, dayNight: e.target.value }))}>
                                                <option value="DAY">DAY</option>
                                                <option value="NIGHT">NIGHT</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Location</label>
                                        <select className="form-select" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))}>
                                            <option value="">Select...</option>
                                            {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Description</label>
                                        <input className="form-input" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Synopsis</label>
                                        <textarea className="form-textarea" value={form.synopsis} onChange={e => setForm(f => ({ ...f, synopsis: e.target.value }))} style={{ minHeight: 120 }} />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Pages</label>
                                            <input className="form-input" type="number" step="0.5" value={form.pages} onChange={e => setForm(f => ({ ...f, pages: parseFloat(e.target.value) || 0 }))} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Est. Duration (min)</label>
                                            <input className="form-input" type="number" value={form.estimatedDuration} onChange={e => setForm(f => ({ ...f, estimatedDuration: parseInt(e.target.value) || 0 }))} />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Status</label>
                                        <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                                            <option value="Not Started">Not Started</option>
                                            <option value="Scheduled">Scheduled</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Cast</label>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                            {cast.map(c => (
                                                <button key={c.id} type="button" className={`chip ${form.cast.includes(c.id) ? 'chip-primary' : ''}`} style={{ cursor: 'pointer' }} onClick={() => toggleCast(c.id)}>
                                                    {c.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Props</label>
                                            <div className="tag-input-container">
                                                {form.props.map((p, i) => (
                                                    <span key={i} className="tag-input-tag">{p} <span className="tag-input-remove" onClick={() => removeTag('props', i)}>×</span></span>
                                                ))}
                                                <input value={propInput} onChange={e => setPropInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag('props', propInput, setPropInput))} placeholder="Add prop..." />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Wardrobe</label>
                                            <div className="tag-input-container">
                                                {form.wardrobe.map((w, i) => (
                                                    <span key={i} className="tag-input-tag">{w} <span className="tag-input-remove" onClick={() => removeTag('wardrobe', i)}>×</span></span>
                                                ))}
                                                <input value={wardrobeInput} onChange={e => setWardrobeInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag('wardrobe', wardrobeInput, setWardrobeInput))} placeholder="Add wardrobe..." />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Notes</label>
                                        <textarea className="form-textarea" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
                                    </div>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)', color: 'var(--text-secondary)', marginBottom: 4 }}>Description</div>
                                        <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)' }}>{scene.description}</p>
                                    </div>
                                    {scene.synopsis && (
                                        <div>
                                            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)', color: 'var(--text-secondary)', marginBottom: 4 }}>Synopsis</div>
                                            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)' }}>{scene.synopsis}</p>
                                        </div>
                                    )}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-4)' }}>
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Pages</div>
                                            <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{scene.pages}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Duration</div>
                                            <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{scene.estimatedDuration} min</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Location</div>
                                            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{loc?.name || '—'}</div>
                                        </div>
                                    </div>
                                    {scene.notes && (
                                        <div style={{ padding: 'var(--space-3) var(--space-4)', background: 'var(--color-warning-light)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)', color: 'var(--color-warning-dark)' }}>
                                            <strong>Notes:</strong> {scene.notes}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Props & Wardrobe */}
                    {!editing && (
                        <div className="card">
                            <div className="card-header">
                                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Requirements</h3>
                            </div>
                            <div className="card-body">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>Props</div>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                            {scene.props.map((p, i) => <span key={i} className="chip">{p}</span>)}
                                            {scene.props.length === 0 && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>No props listed</span>}
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>Wardrobe</div>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                            {scene.wardrobe.map((w, i) => <span key={i} className="chip">{w}</span>)}
                                            {scene.wardrobe.length === 0 && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>No wardrobe listed</span>}
                                        </div>
                                    </div>
                                    {scene.vehicles.length > 0 && (
                                        <div>
                                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>Vehicles</div>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                                {scene.vehicles.map((v, i) => <span key={i} className="chip">{v}</span>)}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Side Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    {/* Cast */}
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Cast ({sceneCast.length})</h3>
                        </div>
                        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {sceneCast.map(c => (
                                <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                    <div className="avatar" style={{ background: c.color }}>{c.avatar}</div>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{c.name}</div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{c.role}</div>
                                    </div>
                                </div>
                            ))}
                            {sceneCast.length === 0 && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>No cast assigned</span>}
                        </div>
                    </div>

                    {/* Scheduled Days */}
                    <div className="card">
                        <div className="card-header">
                            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Shoot Days</h3>
                        </div>
                        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            {relatedDays.map(day => (
                                <div key={day.id} style={{
                                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                                    padding: 'var(--space-2) var(--space-3)', background: 'var(--color-gray-50)',
                                    borderRadius: 'var(--radius-md)', cursor: 'pointer',
                                }} onClick={() => navigate(`/shoot-days/${day.id}`)}>
                                    <div style={{ color: 'var(--text-tertiary)', width: 16, height: 16 }}>{Icons.schedule}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>Day {day.dayNumber}</div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                    </div>
                                    <span className={`badge badge-dot ${day.status === 'Completed' ? 'badge-success' : 'badge-primary'}`}>{day.status}</span>
                                </div>
                            ))}
                            {relatedDays.length === 0 && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>Not scheduled yet</span>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
