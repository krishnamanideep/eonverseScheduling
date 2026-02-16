import { NavLink, useLocation } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { Icons } from '../components/Icons';
import { useApp } from '../data/AppContext';

const navItems = [
    { path: '/', label: 'Dashboard', icon: Icons.dashboard },
    { path: '/scenes', label: 'Scenes', icon: Icons.scenes },
    { path: '/schedule', label: 'Schedule', icon: Icons.schedule },
    { path: '/shoot-days', label: 'Shoot Days', icon: Icons.shootDay },
    { path: '/call-sheets', label: 'Call Sheets', icon: Icons.callSheet },
];

const secondaryNav = [
    { path: '/cast-crew', label: 'Cast & Crew', icon: Icons.cast },
    { path: '/locations', label: 'Locations', icon: Icons.location },
];

function getBreadcrumb(pathname) {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length === 0) return 'Dashboard';
    const labels = {
        scenes: 'Scenes',
        schedule: 'Schedule',
        'shoot-days': 'Shoot Days',
        'call-sheets': 'Call Sheets',
        'cast-crew': 'Cast & Crew',
        locations: 'Locations',
        new: 'New',
        edit: 'Edit',
        preview: 'Preview',
    };
    return parts.map(p => labels[p] || p).join(' / ');
}

export default function AppLayout() {
    const location = useLocation();
    const { project, scenes, shootDays, callSheets } = useApp();

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <div className="sidebar-brand-icon">E</div>
                    <div className="sidebar-brand-text">
                        <span className="sidebar-brand-name">EONVERSE</span>
                        <span className="sidebar-brand-sub">Scheduling</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <div className="sidebar-section-label">Main</div>
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                            {item.label === 'Scenes' && (
                                <span className="sidebar-link-badge">{scenes.length}</span>
                            )}
                            {item.label === 'Shoot Days' && (
                                <span className="sidebar-link-badge">{shootDays.length}</span>
                            )}
                            {item.label === 'Call Sheets' && (
                                <span className="sidebar-link-badge">{callSheets.length}</span>
                            )}
                        </NavLink>
                    ))}

                    <div className="sidebar-section-label" style={{ marginTop: '8px' }}>Resources</div>
                    {secondaryNav.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="sidebar-user">
                        <div className="sidebar-user-avatar">SM</div>
                        <div className="sidebar-user-info">
                            <div className="sidebar-user-name">Sarah Mitchell</div>
                            <div className="sidebar-user-role">Director</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Area */}
            <div className="main-wrapper">
                <header className="main-header">
                    <div className="main-header-left">
                        <div className="main-header-breadcrumb">
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{project.name}</span>
                            <span className="separator">/</span>
                            <span>{getBreadcrumb(location.pathname)}</span>
                        </div>
                    </div>
                    <div className="main-header-right">
                        <div className="search-bar">
                            {Icons.search}
                            <input type="text" placeholder="Search scenes, days, sheets..." />
                        </div>
                        <button className="btn btn-icon btn-ghost">{Icons.bell}</button>
                        <button className="btn btn-icon btn-ghost">{Icons.settings}</button>
                    </div>
                </header>

                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
