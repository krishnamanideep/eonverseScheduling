import { useState, useMemo } from 'react';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function CastCrew() {
    const { cast, crew, scenes, addCast, addCrew, updateCast, updateCrew, deleteCast, deleteCrew } = useApp();
    const [tab, setTab] = useState('cast');
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);

    // Cast stats
    const castWithStats = useMemo(() =>
        cast.map(c => ({
            ...c,
            sceneCount: scenes.filter(sc => sc.cast.includes(c.id)).length,
            totalPages: scenes.filter(sc => sc.cast.includes(c.id)).reduce((s, sc) => s + sc.pages, 0),
        }))
        , [cast, scenes]);

    const filteredCast = castWithStats.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase())
    );

    const filteredCrew = crew.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.department.toLowerCase().includes(search.toLowerCase()) ||
        c.role.toLowerCase().includes(search.toLowerCase())
    );

    const departments = useMemo(() => {
        const deptMap = {};
        crew.forEach(c => {
            if (!deptMap[c.department]) deptMap[c.department] = [];
            deptMap[c.department].push(c);
        });
        return deptMap;
    }, [crew]);

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left">
                    <h1 className="page-title">Cast & Crew</h1>
                    <p className="page-subtitle">{cast.length} cast • {crew.length} crew</p>
                </div>
                <div className="page-actions">
                    <div className="search-bar" style={{ maxWidth: 260 }}>
                        {Icons.search}
                        <input placeholder="Search people..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>{Icons.plus} Add {tab === 'cast' ? 'Cast' : 'Crew'}</button>
                </div>
            </div>

            <div className="tabs" style={{ marginBottom: 'var(--space-4)' }}>
                <button className={`tab ${tab === 'cast' ? 'active' : ''}`} onClick={() => setTab('cast')}>
                    Cast ({cast.length})
                </button>
                <button className={`tab ${tab === 'crew' ? 'active' : ''}`} onClick={() => setTab('crew')}>
                    Crew ({crew.length})
                </button>
            </div>

            {tab === 'cast' ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-4)' }} className="stagger-children">
                    {filteredCast.map(c => (
                        <div key={c.id} className="card">
                            <div className="card-body" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
                                <div className="avatar avatar-lg" style={{ background: c.color, flexShrink: 0 }}>{c.avatar}</div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>{c.name}</div>
                                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary)', fontWeight: 'var(--font-medium)' }}>{c.role}</div>
                                    {c.characterDescription && (
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: 4, lineHeight: 'var(--leading-relaxed)' }}>
                                            {c.characterDescription.substring(0, 80)}...
                                        </div>
                                    )}
                                    <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{c.sceneCount}</div>
                                            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>SCENES</div>
                                        </div>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{c.totalPages}</div>
                                            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>PAGES</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card-footer">
                                {c.phone && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{c.phone}</span>}
                                <button className="btn btn-icon btn-ghost btn-sm" onClick={() => deleteCast(c.id)} title="Remove">
                                    {Icons.trash}
                                </button>
                            </div>
                        </div>
                    ))}
                    {filteredCast.length === 0 && (
                        <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
                            <div className="empty-state-icon">{Icons.cast}</div>
                            <h3>No cast members found</h3>
                            <p>Add cast members to assign them to scenes.</p>
                            <button className="btn btn-primary" onClick={() => setShowModal(true)}>{Icons.plus} Add Cast</button>
                        </div>
                    )}
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    {Object.entries(departments).filter(([, members]) =>
                        members.some(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.department.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase()))
                    ).map(([dept, members]) => (
                        <div key={dept} className="card">
                            <div className="card-header">
                                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>{dept}</h3>
                                <span className="badge">{members.length}</span>
                            </div>
                            <div className="card-body">
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--space-3)' }}>
                                    {members.filter(m =>
                                        m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase())
                                    ).map(member => (
                                        <div key={member.id} style={{
                                            display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                                            padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)',
                                            background: 'var(--color-gray-25)', border: '1px solid var(--border-color-light)',
                                        }}>
                                            <div className="avatar" style={{ background: member.color || 'var(--color-gray-300)', flexShrink: 0 }}>
                                                {member.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                                            </div>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>{member.name}</div>
                                                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{member.role}</div>
                                                {member.phone && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{member.phone}</div>}
                                            </div>
                                            <button className="btn btn-icon btn-ghost btn-sm" onClick={() => deleteCrew(member.id)} title="Remove">
                                                {Icons.trash}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredCrew.length === 0 && (
                        <div className="empty-state">
                            <div className="empty-state-icon">{Icons.crew}</div>
                            <h3>No crew members found</h3>
                            <button className="btn btn-primary" onClick={() => setShowModal(true)}>{Icons.plus} Add Crew</button>
                        </div>
                    )}
                </div>
            )}

            {showModal && (
                tab === 'cast' ? (
                    <AddCastModal onClose={() => setShowModal(false)} addCast={addCast} />
                ) : (
                    <AddCrewModal onClose={() => setShowModal(false)} addCrew={addCrew} />
                )
            )}
        </div>
    );
}

function AddCastModal({ onClose, addCast }) {
    const [form, setForm] = useState({
        name: '', role: '', characterDescription: '', phone: '', email: '',
        avatar: '', color: '#6366f1',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.role) return;
        addCast({
            ...form,
            avatar: form.name.split(' ').map(n => n[0]).join('').substring(0, 2),
        });
        onClose();
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Add Cast Member</h2>
                    <button className="btn btn-icon btn-ghost" onClick={onClose}>{Icons.close}</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Name *</label>
                                <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Character/Role *</label>
                                <input className="form-input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Character Description</label>
                            <textarea className="form-textarea" value={form.characterDescription} onChange={e => setForm(f => ({ ...f, characterDescription: e.target.value }))} />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Phone</label>
                                <input className="form-input" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Color</label>
                                <input className="form-input" type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} style={{ height: 40, padding: 4 }} />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{Icons.plus} Add Cast</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function AddCrewModal({ onClose, addCrew }) {
    const [form, setForm] = useState({
        name: '', role: '', department: 'Camera', phone: '', email: '', color: '#10b981',
    });

    const departments = ['Direction', 'Camera', 'Art', 'Sound', 'Lighting', 'Grip', 'Production', 'Wardrobe', 'Makeup', 'VFX', 'Stunts', 'Transportation'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.role) return;
        addCrew(form);
        onClose();
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Add Crew Member</h2>
                    <button className="btn btn-icon btn-ghost" onClick={onClose}>{Icons.close}</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Name *</label>
                                <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Role *</label>
                                <input className="form-input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} required />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Department</label>
                                <select className="form-select" value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))}>
                                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Phone</label>
                                <input className="form-input" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{Icons.plus} Add Crew</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
