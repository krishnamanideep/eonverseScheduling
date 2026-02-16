import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';

export default function ShootDayList() {
    const { shootDays, getLocationById, getSceneById } = useApp();
    const navigate = useNavigate();
    const [filterStatus, setFilterStatus] = useState('All');

    const sorted = [...shootDays]
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .filter(d => filterStatus === 'All' || d.status === filterStatus);

    return (
        <div className="page animate-fade-in">
            <div className="page-header">
                <div className="page-header-left">
                    <h1 className="page-title">Shoot Days</h1>
                    <p className="page-subtitle">{shootDays.length} days planned</p>
                </div>
                <div className="page-actions">
                    <div className="toggle-group">
                        {['All', 'Completed', 'Scheduled', 'Not Started'].map(status => (
                            <button key={status} className={`toggle-option ${filterStatus === status ? 'active' : ''}`} onClick={() => setFilterStatus(status)}>
                                {status}
                            </button>
                        ))}
                    </div>
                    <button className="btn btn-primary" onClick={() => navigate('/schedule')}>{Icons.plus} Add Day</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 'var(--space-4)' }} className="stagger-children">
                {sorted.map(day => {
                    const loc = getLocationById(day.location);
                    const dayScenes = day.scenes.map(sid => getSceneById(sid)).filter(Boolean);
                    const dayPages = dayScenes.reduce((s, sc) => s + sc.pages, 0);
                    const totalDuration = dayScenes.reduce((s, sc) => s + sc.estimatedDuration, 0);
                    const dateStr = new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

                    return (
                        <div key={day.id} className="card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/shoot-days/${day.id}`)}>
                            <div className="card-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                    <div style={{
                                        width: 48, height: 48, borderRadius: 'var(--radius-xl)',
                                        background: day.status === 'Completed' ? 'var(--color-success-light)' : day.status === 'Scheduled' ? 'var(--color-primary-light)' : 'var(--color-gray-100)',
                                        color: day.status === 'Completed' ? 'var(--color-success-dark)' : day.status === 'Scheduled' ? 'var(--color-primary)' : 'var(--color-gray-500)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: 'var(--font-bold)', fontSize: 'var(--text-xl)',
                                    }}>
                                        {day.dayNumber}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Day {day.dayNumber}</div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{dateStr}</div>
                                    </div>
                                </div>
                                <span className={`badge badge-dot ${day.status === 'Completed' ? 'badge-success' : day.status === 'Scheduled' ? 'badge-primary' : 'badge-secondary'}`}>
                                    {day.status}
                                </span>
                            </div>
                            <div className="card-body">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{dayScenes.length}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Scenes</div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{dayPages}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Pages</div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{day.callTime}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Call</div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>{Math.floor(totalDuration / 60)}h</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Est.</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                                    <div style={{ color: 'var(--text-tertiary)', width: 14, height: 14 }}>{Icons.location}</div>
                                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{loc?.name || 'TBD'}</span>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                                    {dayScenes.slice(0, 3).map(sc => {
                                        const scLoc = getLocationById(sc.location);
                                        return (
                                            <div key={sc.id} className={`scene-strip ${sc.intExt.toLowerCase()}-${sc.dayNight.toLowerCase()}`}>
                                                <div className="scene-strip-number" style={{ fontSize: '11px', minWidth: 32 }}>{sc.sceneNumber}</div>
                                                <div className="scene-strip-body" style={{ padding: '4px 8px' }}>
                                                    <span className="scene-strip-location" style={{ fontSize: '11px' }}>{sc.intExt}. {scLoc?.name || 'TBD'} — {sc.dayNight}</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {dayScenes.length > 3 && (
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', textAlign: 'center', padding: 4 }}>
                                            +{dayScenes.length - 3} more scenes
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {sorted.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon">{Icons.shootDay}</div>
                    <h3>No shoot days found</h3>
                    <p>Create shoot days from the Schedule page to start planning your production.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/schedule')}>{Icons.plus} Go to Schedule</button>
                </div>
            )}
        </div>
    );
}
