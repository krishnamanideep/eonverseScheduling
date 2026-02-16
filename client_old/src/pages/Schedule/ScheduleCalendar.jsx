import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function ScheduleCalendar() {
    const { scenes, shootDays, getLocationById, getSceneById, getUnscheduledScenes, updateShootDay, addShootDay } = useApp();
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState('stripboard'); // 'stripboard' | 'calendar'
    const [showAddModal, setShowAddModal] = useState(false);

    const sortedDays = useMemo(() =>
        [...shootDays].sort((a, b) => new Date(a.date) - new Date(b.date))
        , [shootDays]);

    const unscheduled = getUnscheduledScenes();
    const totalPages = scenes.reduce((s, sc) => s + sc.pages, 0);
    const scheduledPages = sortedDays.reduce((sum, day) =>
        sum + day.scenes.reduce((s, sid) => s + (getSceneById(sid)?.pages || 0), 0)
        , 0);

    const assignSceneToDay = (sceneId, dayId) => {
        const day = shootDays.find(d => d.id === dayId);
        if (day && !day.scenes.includes(sceneId)) {
            updateShootDay({ ...day, scenes: [...day.scenes, sceneId] });
        }
    };

    const removeSceneFromDay = (sceneId, dayId) => {
        const day = shootDays.find(d => d.id === dayId);
        if (day) {
            updateShootDay({ ...day, scenes: day.scenes.filter(sid => sid !== sceneId) });
        }
    };

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left">
                    <h1 className="page-title">Schedule</h1>
                    <p className="page-subtitle">{shootDays.length} shoot days • {scheduledPages}/{totalPages} pages scheduled</p>
                </div>
                <div className="page-actions">
                    <div className="toggle-group">
                        <button className={`toggle-option ${viewMode === 'stripboard' ? 'active' : ''}`} onClick={() => setViewMode('stripboard')}>
                            {Icons.list} Stripboard
                        </button>
                        <button className={`toggle-option ${viewMode === 'calendar' ? 'active' : ''}`} onClick={() => setViewMode('calendar')}>
                            {Icons.grid} Calendar
                        </button>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>{Icons.plus} Add Shoot Day</button>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
                <div className="card-body" style={{ padding: 'var(--space-3) var(--space-5)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>Schedule Progress</span>
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{Math.round((scheduledPages / totalPages) * 100)}% scheduled</span>
                    </div>
                    <div className="progress-bar">
                        <div className="progress-bar-fill" style={{ width: `${(scheduledPages / totalPages) * 100}%` }} />
                    </div>
                </div>
            </div>

            {viewMode === 'stripboard' ? (
                <StripboardView
                    sortedDays={sortedDays}
                    unscheduled={unscheduled}
                    getSceneById={getSceneById}
                    getLocationById={getLocationById}
                    assignSceneToDay={assignSceneToDay}
                    removeSceneFromDay={removeSceneFromDay}
                    navigate={navigate}
                />
            ) : (
                <CalendarView
                    sortedDays={sortedDays}
                    getSceneById={getSceneById}
                    getLocationById={getLocationById}
                    navigate={navigate}
                />
            )}

            {showAddModal && <AddShootDayModal onClose={() => setShowAddModal(false)} addShootDay={addShootDay} shootDays={shootDays} />}
        </div>
    );
}

function StripboardView({ sortedDays, unscheduled, getSceneById, getLocationById, assignSceneToDay, removeSceneFromDay, navigate }) {
    const [dragScene, setDragScene] = useState(null);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 'var(--space-4)' }}>
            {/* Unscheduled Scenes */}
            <div className="card" style={{ height: 'fit-content', position: 'sticky', top: 'calc(var(--header-height) + var(--space-6))' }}>
                <div className="card-header">
                    <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Unscheduled</h3>
                    <span className="badge badge-warning">{unscheduled.length}</span>
                </div>
                <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', maxHeight: '60vh', overflowY: 'auto' }}>
                    {unscheduled.map(scene => {
                        const loc = getLocationById(scene.location);
                        return (
                            <div
                                key={scene.id}
                                className={`scene-strip ${scene.intExt.toLowerCase()}-${scene.dayNight.toLowerCase()}`}
                                draggable
                                onDragStart={() => setDragScene(scene.id)}
                                onDragEnd={() => setDragScene(null)}
                                onClick={() => navigate(`/scenes/${scene.id}`)}
                            >
                                <div className="scene-strip-number">{scene.sceneNumber}</div>
                                <div className="scene-strip-body">
                                    <div className="scene-strip-info">
                                        <span className="scene-strip-location">{scene.intExt}. {loc?.name || 'TBD'}</span>
                                        <span className="scene-strip-desc">{scene.dayNight} • {scene.pages}pg</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {unscheduled.length === 0 && (
                        <div style={{ textAlign: 'center', padding: 'var(--space-4)', color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
                            All scenes scheduled! ✓
                        </div>
                    )}
                </div>
            </div>

            {/* Stripboard */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {sortedDays.map(day => {
                    const loc = getLocationById(day.location);
                    const dayScenes = day.scenes.map(sid => getSceneById(sid)).filter(Boolean);
                    const dayPages = dayScenes.reduce((s, sc) => s + sc.pages, 0);
                    const dayDuration = dayScenes.reduce((s, sc) => s + sc.estimatedDuration, 0);
                    const dateStr = new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

                    return (
                        <div
                            key={day.id}
                            className="card"
                            onDragOver={e => e.preventDefault()}
                            onDrop={() => { if (dragScene) assignSceneToDay(dragScene, day.id); }}
                            style={{ border: dragScene ? '2px dashed var(--color-primary)' : undefined }}
                        >
                            <div className="card-header" style={{ cursor: 'pointer' }} onClick={() => navigate(`/shoot-days/${day.id}`)}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: 'var(--radius-lg)',
                                        background: day.status === 'Completed' ? 'var(--color-success-light)' : 'var(--color-primary-light)',
                                        color: day.status === 'Completed' ? 'var(--color-success-dark)' : 'var(--color-primary)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: 'var(--font-bold)', fontSize: 'var(--text-md)',
                                    }}>
                                        {day.dayNumber}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Day {day.dayNumber} — {dateStr}</div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                                            {loc?.name || 'TBD'} • Call: {day.callTime} • {dayScenes.length} scenes • {dayPages} pgs
                                        </div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{Math.floor(dayDuration / 60)}h {dayDuration % 60}m est.</span>
                                    <span className={`badge badge-dot ${day.status === 'Completed' ? 'badge-success' : day.status === 'Scheduled' ? 'badge-primary' : 'badge-secondary'}`}>
                                        {day.status}
                                    </span>
                                </div>
                            </div>
                            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', padding: 'var(--space-3) var(--space-5)' }}>
                                {dayScenes.map(scene => {
                                    const sceneLoc = getLocationById(scene.location);
                                    return (
                                        <div
                                            key={scene.id}
                                            className={`scene-strip ${scene.intExt.toLowerCase()}-${scene.dayNight.toLowerCase()}`}
                                            onClick={() => navigate(`/scenes/${scene.id}`)}
                                        >
                                            <div className="scene-strip-number">{scene.sceneNumber}</div>
                                            <div className="scene-strip-body">
                                                <div className="scene-strip-info">
                                                    <span className="scene-strip-location">{scene.intExt}. {sceneLoc?.name || 'TBD'} — {scene.dayNight}</span>
                                                    <span className="scene-strip-desc">{scene.description.substring(0, 80)}</span>
                                                </div>
                                                <div className="scene-strip-meta">
                                                    <span>{scene.pages} pg</span>
                                                    <span>{scene.estimatedDuration}m</span>
                                                    <span>{scene.cast.length} cast</span>
                                                </div>
                                                <button
                                                    className="btn btn-icon btn-ghost btn-sm"
                                                    onClick={e => { e.stopPropagation(); removeSceneFromDay(scene.id, day.id); }}
                                                    title="Remove from day"
                                                    style={{ color: 'var(--color-danger)' }}
                                                >{Icons.close}</button>
                                            </div>
                                        </div>
                                    );
                                })}
                                {dayScenes.length === 0 && (
                                    <div style={{
                                        padding: 'var(--space-4)', textAlign: 'center',
                                        border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-lg)',
                                        color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)',
                                    }}>
                                        Drag scenes here to schedule
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function CalendarView({ sortedDays, getSceneById, getLocationById, navigate }) {
    const startDate = sortedDays.length > 0 ? new Date(sortedDays[0].date) : new Date();
    const endDate = sortedDays.length > 0 ? new Date(sortedDays[sortedDays.length - 1].date) : new Date();
    endDate.setDate(endDate.getDate() + 7);

    const weeks = [];
    const current = new Date(startDate);
    current.setDate(current.getDate() - current.getDay());

    while (current <= endDate) {
        const week = [];
        for (let i = 0; i < 7; i++) {
            week.push(new Date(current));
            current.setDate(current.getDate() + 1);
        }
        weeks.push(week);
    }

    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayMap = {};
    sortedDays.forEach(day => {
        dayMap[day.date] = day;
    });

    return (
        <div className="calendar-grid" style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {dayHeaders.map(d => (
                <div key={d} className="calendar-day-header">{d}</div>
            ))}
            {weeks.flat().map((date, idx) => {
                const dateStr = date.toISOString().split('T')[0];
                const day = dayMap[dateStr];
                const isToday = dateStr === new Date().toISOString().split('T')[0];
                return (
                    <div key={idx} className={`calendar-day ${isToday ? 'today' : ''}`}>
                        <div className="calendar-day-number">{date.getDate()}</div>
                        {day && (
                            <div
                                className="calendar-event"
                                style={{
                                    background: day.status === 'Completed' ? 'var(--color-success-light)' : 'var(--color-primary-light)',
                                    color: day.status === 'Completed' ? 'var(--color-success-dark)' : 'var(--color-primary-dark)',
                                    cursor: 'pointer',
                                }}
                                onClick={() => navigate(`/shoot-days/${day.id}`)}
                            >
                                Day {day.dayNumber} • {day.scenes.length}sc
                            </div>
                        )}
                        {day && day.scenes.map(sid => {
                            const sc = getSceneById(sid);
                            if (!sc) return null;
                            return (
                                <div
                                    key={sid}
                                    className="calendar-event"
                                    style={{
                                        background: sc.intExt === 'INT'
                                            ? (sc.dayNight === 'DAY' ? 'var(--scene-int-day)' : 'var(--scene-int-night)')
                                            : (sc.dayNight === 'DAY' ? 'var(--scene-ext-day)' : 'var(--scene-ext-night)'),
                                        cursor: 'pointer',
                                    }}
                                    onClick={() => navigate(`/scenes/${sc.id}`)}
                                >
                                    Sc {sc.sceneNumber}
                                </div>
                            );
                        })}
                    </div>
                );
            })}
        </div>
    );
}

function AddShootDayModal({ onClose, addShootDay, shootDays }) {
    const { locations } = useApp();
    const [form, setForm] = useState({
        date: '', dayNumber: shootDays.length + 1, unit: 'Main Unit',
        scenes: [], location: '', callTime: '07:00', wrapTime: '18:00',
        notes: '', weather: '', status: 'Scheduled',
        sunrise: '', sunset: '', hospital: '', parking: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.date) return;
        addShootDay(form);
        onClose();
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Add Shoot Day</h2>
                    <button className="btn btn-icon btn-ghost" onClick={onClose}>{Icons.close}</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                        <div className="form-row-3">
                            <div className="form-group">
                                <label className="form-label">Date *</label>
                                <input className="form-input" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Day Number</label>
                                <input className="form-input" type="number" value={form.dayNumber} onChange={e => setForm(f => ({ ...f, dayNumber: parseInt(e.target.value) || 1 }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Unit</label>
                                <select className="form-select" value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))}>
                                    <option>Main Unit</option>
                                    <option>Second Unit</option>
                                    <option>Splinter Unit</option>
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
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Call Time</label>
                                <input className="form-input" type="time" value={form.callTime} onChange={e => setForm(f => ({ ...f, callTime: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Wrap Time</label>
                                <input className="form-input" type="time" value={form.wrapTime} onChange={e => setForm(f => ({ ...f, wrapTime: e.target.value }))} />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Weather</label>
                                <input className="form-input" value={form.weather} onChange={e => setForm(f => ({ ...f, weather: e.target.value }))} placeholder="e.g., Sunny, 72°F" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Hospital / Emergency</label>
                                <input className="form-input" value={form.hospital} onChange={e => setForm(f => ({ ...f, hospital: e.target.value }))} placeholder="Nearest hospital" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Parking</label>
                            <input className="form-input" value={form.parking} onChange={e => setForm(f => ({ ...f, parking: e.target.value }))} placeholder="Parking instructions" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Notes</label>
                            <textarea className="form-textarea" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Day notes..." />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{Icons.plus} Add Shoot Day</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
