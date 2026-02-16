import { useState, useMemo } from 'react';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function Locations() {
    const { locations, addLocation, updateLocation, deleteLocation, scenes, shootDays } = useApp();
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const locStats = useMemo(() =>
        locations.map(loc => ({
            ...loc,
            sceneCount: scenes.filter(s => s.location === loc.id).length,
            shootDayCount: shootDays.filter(d => d.location === loc.id).length,
        }))
        , [locations, scenes, shootDays]);

    const handleEdit = (loc) => {
        setEditingId(loc.id);
        setShowModal(true);
    };

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left">
                    <h1 className="page-title">Locations</h1>
                    <p className="page-subtitle">{locations.length} locations</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-primary" onClick={() => { setEditingId(null); setShowModal(true); }}>{Icons.plus} Add Location</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-4)' }} className="stagger-children">
                {locStats.map(loc => (
                    <div key={loc.id} className="card">
                        <div className="card-header">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                <div style={{
                                    width: 40, height: 40, borderRadius: 'var(--radius-lg)',
                                    background: 'var(--color-primary-lighter)',
                                    color: 'var(--color-primary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    {Icons.location}
                                </div>
                                <div>
                                    <div style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>{loc.name}</div>
                                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{loc.type || 'Location'}</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 4 }}>
                                <button className="btn btn-icon btn-ghost btn-sm" onClick={() => handleEdit(loc)}>{Icons.edit}</button>
                                <button className="btn btn-icon btn-ghost btn-sm" onClick={() => { if (confirm('Delete this location?')) deleteLocation(loc.id); }}>{Icons.trash}</button>
                            </div>
                        </div>
                        <div className="card-body">
                            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>{loc.address}</div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                                <div style={{
                                    textAlign: 'center', padding: 'var(--space-3)',
                                    background: 'var(--color-gray-50)', borderRadius: 'var(--radius-lg)',
                                }}>
                                    <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)' }}>{loc.sceneCount}</div>
                                    <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Scenes</div>
                                </div>
                                <div style={{
                                    textAlign: 'center', padding: 'var(--space-3)',
                                    background: 'var(--color-gray-50)', borderRadius: 'var(--radius-lg)',
                                }}>
                                    <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)' }}>{loc.shootDayCount}</div>
                                    <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Shoot Days</div>
                                </div>
                            </div>
                            {loc.contact && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                                    {Icons.phone} {loc.contact}
                                </div>
                            )}
                            {loc.notes && (
                                <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-2) var(--space-3)', background: 'var(--color-primary-lighter)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-xs)', color: 'var(--color-primary-dark)' }}>
                                    {loc.notes}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {locStats.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon">{Icons.location}</div>
                    <h3>No locations yet</h3>
                    <p>Add filming locations to assign them to scenes and shoot days.</p>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>{Icons.plus} Add Location</button>
                </div>
            )}

            {showModal && (
                <LocationModal
                    location={editingId ? locations.find(l => l.id === editingId) : null}
                    onClose={() => { setShowModal(false); setEditingId(null); }}
                    onSave={(data) => {
                        if (editingId) updateLocation({ id: editingId, ...data });
                        else addLocation(data);
                        setShowModal(false);
                        setEditingId(null);
                    }}
                />
            )}
        </div>
    );
}

function LocationModal({ location, onClose, onSave }) {
    const [form, setForm] = useState(location || {
        name: '', address: '', type: 'Studio', contact: '', notes: '',
        coordinates: '', parkingInfo: '', permit: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name) return;
        onSave(form);
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{location ? 'Edit Location' : 'Add Location'}</h2>
                    <button className="btn btn-icon btn-ghost" onClick={onClose}>{Icons.close}</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Name *</label>
                                <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Location name" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Type</label>
                                <select className="form-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                                    <option>Studio</option>
                                    <option>On Location</option>
                                    <option>Exterior</option>
                                    <option>Interior</option>
                                    <option>Backlot</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Address</label>
                            <input className="form-input" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Full address" />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Contact</label>
                                <input className="form-input" value={form.contact} onChange={e => setForm(f => ({ ...f, contact: e.target.value }))} placeholder="Contact person / phone" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Parking Info</label>
                                <input className="form-input" value={form.parkingInfo || ''} onChange={e => setForm(f => ({ ...f, parkingInfo: e.target.value }))} placeholder="Parking instructions" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Notes</label>
                            <textarea className="form-textarea" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Access notes, restrictions, etc." />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{Icons.check} {location ? 'Update' : 'Add'} Location</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
