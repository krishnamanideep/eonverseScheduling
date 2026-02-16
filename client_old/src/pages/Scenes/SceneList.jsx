import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';
import { COLORS, generateId } from '../../data/seedData';

export default function SceneList() {
    const { scenes, locations, cast, getLocationById, getCastById, addScene, deleteScene, bulkDeleteScenes, bulkUpdateScenes } = useApp();
    const navigate = useNavigate();

    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterIntExt, setFilterIntExt] = useState('All');
    const [filterDayNight, setFilterDayNight] = useState('All');
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [sortField, setSortField] = useState('sceneNumber');
    const [sortDir, setSortDir] = useState('asc');

    const filteredScenes = useMemo(() => {
        let result = [...scenes];
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(s =>
                s.sceneNumber.toLowerCase().includes(q) ||
                s.description.toLowerCase().includes(q) ||
                getLocationById(s.location)?.name.toLowerCase().includes(q)
            );
        }
        if (filterStatus !== 'All') result = result.filter(s => s.status === filterStatus);
        if (filterIntExt !== 'All') result = result.filter(s => s.intExt === filterIntExt);
        if (filterDayNight !== 'All') result = result.filter(s => s.dayNight === filterDayNight);

        result.sort((a, b) => {
            let av = a[sortField], bv = b[sortField];
            if (sortField === 'sceneNumber') { av = parseInt(av); bv = parseInt(bv); }
            if (sortField === 'location') { av = getLocationById(av)?.name || ''; bv = getLocationById(bv)?.name || ''; }
            if (av < bv) return sortDir === 'asc' ? -1 : 1;
            if (av > bv) return sortDir === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [scenes, search, filterStatus, filterIntExt, filterDayNight, sortField, sortDir, getLocationById]);

    const toggleSort = (field) => {
        if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortField(field); setSortDir('asc'); }
    };

    const toggleSelect = (id) => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id); else next.add(id);
            return next;
        });
    };

    const toggleSelectAll = () => {
        if (selectedIds.size === filteredScenes.length) setSelectedIds(new Set());
        else setSelectedIds(new Set(filteredScenes.map(s => s.id)));
    };

    const handleBulkDelete = () => {
        if (selectedIds.size > 0 && confirm(`Delete ${selectedIds.size} scene(s)?`)) {
            bulkDeleteScenes([...selectedIds]);
            setSelectedIds(new Set());
        }
    };

    const handleBulkStatus = (status) => {
        bulkUpdateScenes([...selectedIds], { status });
        setSelectedIds(new Set());
    };

    const statusColor = (status) => {
        switch (status) {
            case 'Completed': return 'badge-success';
            case 'Scheduled': return 'badge-primary';
            default: return 'badge-secondary';
        }
    };

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left">
                    <h1 className="page-title">Scenes</h1>
                    <p className="page-subtitle">{scenes.length} scenes • {scenes.reduce((s, sc) => s + sc.pages, 0)} pages total</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
                        {Icons.plus} <span>New Scene</span>
                    </button>
                </div>
            </div>

            {/* Toolbar */}
            <div className="toolbar">
                <div className="toolbar-left">
                    <div className="search-bar">
                        {Icons.search}
                        <input type="text" placeholder="Search scenes..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <select className="form-select" style={{ width: 'auto', padding: '6px 32px 6px 10px', fontSize: 'var(--text-sm)' }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                        <option value="All">All Status</option>
                        <option value="Not Started">Not Started</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Completed">Completed</option>
                    </select>
                    <select className="form-select" style={{ width: 'auto', padding: '6px 32px 6px 10px', fontSize: 'var(--text-sm)' }} value={filterIntExt} onChange={e => setFilterIntExt(e.target.value)}>
                        <option value="All">INT/EXT</option>
                        <option value="INT">INT</option>
                        <option value="EXT">EXT</option>
                    </select>
                    <select className="form-select" style={{ width: 'auto', padding: '6px 32px 6px 10px', fontSize: 'var(--text-sm)' }} value={filterDayNight} onChange={e => setFilterDayNight(e.target.value)}>
                        <option value="All">Day/Night</option>
                        <option value="DAY">DAY</option>
                        <option value="NIGHT">NIGHT</option>
                    </select>
                </div>
                <div className="toolbar-right">
                    {selectedIds.size > 0 && (
                        <>
                            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{selectedIds.size} selected</span>
                            <button className="btn btn-sm btn-secondary" onClick={() => handleBulkStatus('Completed')}>Mark Complete</button>
                            <button className="btn btn-sm btn-danger" onClick={handleBulkDelete}>{Icons.trash} Delete</button>
                        </>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th style={{ width: 40 }}>
                                <input type="checkbox" checked={selectedIds.size === filteredScenes.length && filteredScenes.length > 0} onChange={toggleSelectAll} />
                            </th>
                            <th className="sortable" onClick={() => toggleSort('sceneNumber')} style={{ width: 60 }}>
                                # {sortField === 'sceneNumber' && (sortDir === 'asc' ? '↑' : '↓')}
                            </th>
                            <th style={{ width: 80 }}>Type</th>
                            <th className="sortable" onClick={() => toggleSort('location')}>
                                Location {sortField === 'location' && (sortDir === 'asc' ? '↑' : '↓')}
                            </th>
                            <th>Description</th>
                            <th style={{ width: 120 }}>Cast</th>
                            <th className="sortable" onClick={() => toggleSort('pages')} style={{ width: 70 }}>
                                Pages {sortField === 'pages' && (sortDir === 'asc' ? '↑' : '↓')}
                            </th>
                            <th className="sortable" onClick={() => toggleSort('status')} style={{ width: 110 }}>
                                Status {sortField === 'status' && (sortDir === 'asc' ? '↑' : '↓')}
                            </th>
                            <th style={{ width: 50 }} />
                        </tr>
                    </thead>
                    <tbody>
                        {filteredScenes.map(scene => {
                            const loc = getLocationById(scene.location);
                            const sceneCast = scene.cast.map(cid => getCastById(cid)).filter(Boolean);
                            return (
                                <tr key={scene.id} className="clickable" onClick={() => navigate(`/scenes/${scene.id}`)}>
                                    <td onClick={e => e.stopPropagation()}>
                                        <input type="checkbox" checked={selectedIds.has(scene.id)} onChange={() => toggleSelect(scene.id)} />
                                    </td>
                                    <td>
                                        <span style={{ fontWeight: 'var(--font-bold)', color: 'var(--text-primary)' }}>{scene.sceneNumber}</span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 4 }}>
                                            <span className="chip">{scene.intExt}</span>
                                            <span className="chip" style={{ background: scene.dayNight === 'NIGHT' ? 'var(--color-gray-800)' : 'var(--color-warning-light)', color: scene.dayNight === 'NIGHT' ? 'var(--color-white)' : 'var(--color-warning-dark)' }}>
                                                {scene.dayNight === 'DAY' ? '☀' : '☽'} {scene.dayNight}
                                            </span>
                                        </div>
                                    </td>
                                    <td style={{ fontWeight: 'var(--font-medium)' }}>{loc?.name || '—'}</td>
                                    <td style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {scene.description}
                                    </td>
                                    <td>
                                        <div className="avatar-group">
                                            {sceneCast.slice(0, 3).map(c => (
                                                <div key={c.id} className="avatar avatar-sm" style={{ background: c.color }} title={c.name}>
                                                    {c.avatar}
                                                </div>
                                            ))}
                                            {sceneCast.length > 3 && (
                                                <div className="avatar avatar-sm" style={{ background: 'var(--color-gray-400)' }}>+{sceneCast.length - 3}</div>
                                            )}
                                        </div>
                                    </td>
                                    <td>{scene.pages}</td>
                                    <td>
                                        <span className={`badge badge-dot ${statusColor(scene.status)}`}>{scene.status}</span>
                                    </td>
                                    <td onClick={e => e.stopPropagation()}>
                                        <button className="btn btn-icon btn-ghost btn-sm" onClick={() => navigate(`/scenes/${scene.id}`)}>{Icons.edit}</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {filteredScenes.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon">{Icons.scenes}</div>
                    <h3>No scenes found</h3>
                    <p>Try adjusting your filters or create a new scene to get started.</p>
                    <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>{Icons.plus} Create Scene</button>
                </div>
            )}

            {/* Create Scene Modal */}
            {showCreateModal && <SceneCreateModal onClose={() => setShowCreateModal(false)} />}
        </div>
    );
}

function SceneCreateModal({ onClose }) {
    const { addScene, locations, cast } = useApp();
    const [form, setForm] = useState({
        sceneNumber: '', intExt: 'INT', dayNight: 'DAY', location: '',
        description: '', synopsis: '', cast: [], props: [], wardrobe: [], vehicles: [],
        pages: 1, estimatedDuration: 30, status: 'Not Started', notes: '',
    });
    const [propInput, setPropInput] = useState('');
    const [wardrobeInput, setWardrobeInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.sceneNumber || !form.description) return;
        addScene(form);
        onClose();
    };

    const toggleCast = (id) => {
        setForm(f => ({
            ...f,
            cast: f.cast.includes(id) ? f.cast.filter(c => c !== id) : [...f.cast, id]
        }));
    };

    const addTag = (field, value, setter) => {
        if (value.trim()) {
            setForm(f => ({ ...f, [field]: [...f[field], value.trim()] }));
            setter('');
        }
    };

    const removeTag = (field, index) => {
        setForm(f => ({ ...f, [field]: f[field].filter((_, i) => i !== index) }));
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>New Scene</h2>
                    <button className="btn btn-icon btn-ghost" onClick={onClose}>{Icons.close}</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                        <div className="form-row-3">
                            <div className="form-group">
                                <label className="form-label">Scene Number *</label>
                                <input className="form-input" type="text" value={form.sceneNumber} onChange={e => setForm(f => ({ ...f, sceneNumber: e.target.value }))} placeholder="e.g., 19" required />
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
                                <option value="">Select location...</option>
                                {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Description *</label>
                            <input className="form-input" type="text" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief scene description" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Synopsis</label>
                            <textarea className="form-textarea" value={form.synopsis} onChange={e => setForm(f => ({ ...f, synopsis: e.target.value }))} placeholder="Detailed synopsis..." />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Cast</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {cast.map(c => (
                                    <button key={c.id} type="button"
                                        className={`chip ${form.cast.includes(c.id) ? 'chip-primary' : ''}`}
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => toggleCast(c.id)}
                                    >
                                        {c.name} ({c.role})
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
                        <div className="form-row-3">
                            <div className="form-group">
                                <label className="form-label">Pages</label>
                                <input className="form-input" type="number" step="0.5" min="0.5" value={form.pages} onChange={e => setForm(f => ({ ...f, pages: parseFloat(e.target.value) || 0 }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Est. Duration (min)</label>
                                <input className="form-input" type="number" value={form.estimatedDuration} onChange={e => setForm(f => ({ ...f, estimatedDuration: parseInt(e.target.value) || 0 }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Status</label>
                                <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                                    <option value="Not Started">Not Started</option>
                                    <option value="Scheduled">Scheduled</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Notes</label>
                            <textarea className="form-textarea" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Production notes..." />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{Icons.plus} Create Scene</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
