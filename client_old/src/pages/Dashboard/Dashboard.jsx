import { useApp } from '../../data/AppContext';
import { Icons } from '../../components/Icons';
import AnimateIn from '../../shared/components/AnimateIn';

export default function Dashboard() {
    const { project, scenes, shootDays, callSheets, cast, crew, locations, getLocationById } = useApp();

    const completedScenes = scenes.filter(s => s.status === 'Completed').length;
    const scheduledScenes = scenes.filter(s => s.status === 'Scheduled').length;
    const notStartedScenes = scenes.filter(s => s.status === 'Not Started').length;
    const totalPages = scenes.reduce((sum, s) => sum + (s.pages || 0), 0);
    const completedDays = shootDays.filter(d => d.status === 'Completed').length;
    const sentCallSheets = callSheets.filter(cs => cs.status === 'Sent').length;
    const progressPct = scenes.length > 0 ? Math.round((completedScenes / scenes.length) * 100) : 0;

    const upcomingDays = shootDays
        .filter(d => d.status !== 'Completed')
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);

    const recentScenes = scenes.slice(0, 6);
    const getId = (entity) => entity._id || entity.id;

    const stats = [
        { label: 'Total Scenes', value: scenes.length, sub: `${totalPages} pages total`, color: 'var(--color-success)', icon: Icons.scenes },
        { label: 'Shoot Days', value: shootDays.length, sub: `${completedDays} completed`, color: 'var(--color-primary)', icon: Icons.shootDays },
        { label: 'Call Sheets', value: callSheets.length, sub: `${sentCallSheets} sent`, color: 'var(--color-success)', icon: Icons.callSheets },
        { label: 'Cast & Crew', value: cast.length + crew.length, sub: `${cast.length} cast · ${crew.length} crew`, color: 'var(--color-secondary)', icon: Icons.cast },
    ];

    return (
        <div className="page">
            <AnimateIn type="fadeInDown" duration={400}>
                <div className="page-header">
                    <div className="page-header-left">
                        <h1 className="page-title">Dashboard</h1>
                        <p className="page-subtitle">{project.name} — {project.type || 'Feature Film'} • {project.status}</p>
                    </div>
                    <div className="page-actions">
                        <button className="btn btn-secondary">{Icons.download} <span>Export</span></button>
                        <button className="btn btn-primary">{Icons.plus} <span>Quick Add</span></button>
                    </div>
                </div>
            </AnimateIn>

            {/* Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                {stats.map((stat, i) => (
                    <AnimateIn key={stat.label} type="fadeInUp" stagger={i + 1} className="stat-card hover-lift-sm">
                        <span className="stat-label">{stat.label}</span>
                        <span className="stat-value animate-count-up">{stat.value}</span>
                        <span className="stat-change" style={{ color: stat.color }}>{stat.sub}</span>
                    </AnimateIn>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
                {/* Scene Progress */}
                <AnimateIn type="fadeInLeft" delay={200} className="card">
                    <div className="card-header">
                        <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Scene Progress</h3>
                        <span className="badge badge-primary">{progressPct}%</span>
                    </div>
                    <div className="card-body">
                        <div className="progress-bar progress-bar-animated" style={{ marginBottom: 'var(--space-4)' }}>
                            <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-success)' }} />
                                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Completed ({completedScenes})</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)' }} />
                                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Scheduled ({scheduledScenes})</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-gray-300)' }} />
                                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Not Started ({notStartedScenes})</span>
                            </div>
                        </div>

                        <div style={{ marginTop: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            {recentScenes.map((scene, i) => {
                                const loc = typeof scene.location === 'object' ? scene.location : getLocationById(scene.location);
                                return (
                                    <AnimateIn
                                        key={getId(scene)}
                                        type="stripSlide"
                                        stagger={i + 1}
                                        className={`scene-strip ${scene.intExt.toLowerCase()}-${scene.dayNight.toLowerCase()}`}
                                    >
                                        <div className="scene-strip-number">{scene.sceneNumber}</div>
                                        <div className="scene-strip-body">
                                            <div className="scene-strip-info">
                                                <span className="scene-strip-location">{scene.intExt}. {loc?.name || 'TBD'} — {scene.dayNight}</span>
                                                <span className="scene-strip-desc">{scene.description.substring(0, 60)}...</span>
                                            </div>
                                            <span className={`badge badge-dot ${scene.status === 'Completed' ? 'badge-success' : scene.status === 'Scheduled' ? 'badge-primary' : 'badge-secondary'}`}>
                                                {scene.status}
                                            </span>
                                        </div>
                                    </AnimateIn>
                                );
                            })}
                        </div>
                    </div>
                </AnimateIn>

                {/* Upcoming Shoot Days */}
                <AnimateIn type="fadeInRight" delay={200} className="card">
                    <div className="card-header">
                        <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Upcoming Shoot Days</h3>
                        <span className="badge badge-secondary">{upcomingDays.length} days</span>
                    </div>
                    <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                        {upcomingDays.map((day, i) => {
                            const loc = typeof day.location === 'object' ? day.location : getLocationById(day.location);
                            const dateStr = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
                            const dayScenes = Array.isArray(day.scenes) ? day.scenes : [];
                            return (
                                <AnimateIn key={getId(day)} type="fadeInUp" stagger={i + 1} style={{
                                    display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
                                    padding: 'var(--space-3) var(--space-4)',
                                    background: 'var(--color-gray-50)', borderRadius: 'var(--radius-lg)',
                                    transition: 'all var(--transition-fast)',
                                    cursor: 'pointer',
                                }} className="hover-lift-sm">
                                    <div style={{
                                        width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                                        background: 'var(--color-primary-light)', color: 'var(--color-primary)',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                        fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', lineHeight: 1.2,
                                    }}>
                                        <span style={{ fontSize: '16px' }}>{new Date(day.date).getDate()}</span>
                                        <span style={{ fontSize: '10px', textTransform: 'uppercase' }}>
                                            {new Date(day.date).toLocaleDateString('en-US', { month: 'short' })}
                                        </span>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>
                                            Day {day.dayNumber} — {dateStr}
                                        </div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                                            {loc?.name || 'TBD'} • {dayScenes.length} scenes • Call: {day.callTime}
                                        </div>
                                    </div>
                                    <span className={`badge badge-dot ${day.status === 'Scheduled' ? 'badge-primary' : 'badge-secondary'}`}>
                                        {day.status}
                                    </span>
                                </AnimateIn>
                            );
                        })}
                    </div>
                </AnimateIn>
            </div>

            {/* Quick Info Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', marginTop: 'var(--space-6)' }}>
                <AnimateIn type="fadeInUp" delay={400} className="card">
                    <div className="card-header">
                        <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Locations</h3>
                        <span className="badge badge-secondary">{locations.length}</span>
                    </div>
                    <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        {locations.map((loc, i) => (
                            <AnimateIn key={getId(loc)} type="fadeInLeft" stagger={i + 1} style={{
                                display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                                padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)',
                            }}>
                                <div style={{ color: 'var(--text-tertiary)', width: 16, height: 16 }}>{Icons.location}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{loc.name}</div>
                                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{loc.address}</div>
                                </div>
                                <span className="badge badge-secondary">{loc.type}</span>
                            </AnimateIn>
                        ))}
                    </div>
                </AnimateIn>

                <AnimateIn type="fadeInUp" delay={500} className="card">
                    <div className="card-header">
                        <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--font-semibold)' }}>Key Cast</h3>
                    </div>
                    <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                        {cast.slice(0, 6).map((member, i) => (
                            <AnimateIn key={getId(member)} type="fadeInRight" stagger={i + 1} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                <div className="avatar" style={{ background: member.color }}>{member.avatar}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{member.name}</div>
                                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{member.role}</div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </AnimateIn>
            </div>
        </div>
    );
}
