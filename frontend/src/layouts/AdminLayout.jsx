import { NavLink, Outlet } from 'react-router-dom';
import { use, useState } from 'react';

const masterMenus = [
    { path: 'departemen', label: 'Departemen', icon:'bi-building'},
    { path: 'jabatan', label: 'Jabatan', icon:'bi-briefcase'},
    { path: 'lokasi-kantor', label: 'Lokasi Kantor', icon: 'bi-geo-alt'},
    { path: 'shift-kerja', label: 'Shift Kerja', icon: 'bi-clock'},
    { path: 'hari-libur', label: 'Hari Libur', icon: 'bi-calendar-event'},
];



function AdminLayout() {

    const [masterOpen, setMasterOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

     const menus = [
        { path: '/admin/dashboard', label: 'Dashboard', icon: 'bi-grid-1x2' },
        { path: '/admin/karyawan', label: 'Data Karyawan', icon: 'bi-people' },
        { path: '/admin/approval', label: 'Persetujuan', icon: 'bi-check2-square' },
        { path: '/admin/laporan', label: 'Laporan', icon: 'bi-file-earmark-bar-graph' },
        { path: '/admin/settings', label: 'Pengaturan', icon: 'bi-gear' },
    ];

    return (
        <div className="ems-layout">

            {mobileOpen && (
                <div
                    className="ems-overlay"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside className={`ems-sidebar ${mobileOpen ? 'mobile-open' : ''}`}>

                <div className="ems-brand">
                    <div className="ems-brand-icon">
                        <i className="bi bi-buildings"></i>
                    </div>

                    <div>
                        <h5>EMS SYSTEM</h5>
                        <small>Administration Portal</small>
                    </div>
                </div>

                <div className="ems-sidebar-content">

                    <p className="ems-menu-label">MAIN MENU</p>

                    <NavLink
                        to="/admin/dashboard"
                        className={({ isActive }) =>
                            `ems-menu-item ${isActive ? 'active' : ''}`
                        }
                        onClick={() => setMobileOpen(false)}
                    >
                        <i className="bi bi-grid-1x2"></i>
                        Dashboard
                    </NavLink>

                    <p className="ems-menu-label mt-4">MANAGEMENT</p>

                    <button
                        className="ems-menu-item"
                        onClick={() => setMasterOpen(!masterOpen)}
                    >
                        <i className="bi bi-database"></i>
                        <span>Master Data</span>
                        <i className={`bi ms-auto ${
                            masterOpen ? 'bi-chevron-up' : 'bi-chevron-down'
                        }`}></i>
                    </button>

                    {masterOpen && (
                        <div className="ems-submenu">
                            {masterMenus.map(item => (
                                <NavLink
                                    key={item.path}
                                    to={`/admin/master-data/${item.path}`}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    <i className={`bi ${item.icon}`}></i>
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    )}

                    {menus.slice(1, 2).map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `ems-menu-item ${isActive ? 'active' : ''}`
                            }
                            onClick={() => setMobileOpen(false)}
                        >
                            <i className={`bi ${item.icon}`}></i>
                            {item.label}
                        </NavLink>
                    ))}

                    <p className="ems-menu-label mt-4">
                        ATTENDANCE & REPORT
                    </p>

                    {menus.slice(2).map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `ems-menu-item ${isActive ? 'active' : ''}`
                            }
                            onClick={() => setMobileOpen(false)}
                        >
                            <i className={`bi ${item.icon}`}></i>
                            {item.label}
                        </NavLink>
                    ))}

                </div>

                <div className="ems-sidebar-footer">
                    <div className="ems-avatar">AD</div>
                    <div>
                        <strong>Administrator</strong>
                        <small>Super Admin</small>
                    </div>
                    <i className="bi bi-three-dots-vertical ms-auto"></i>
                </div>

            </aside>

            <main className="ems-main">

                <header className="ems-topbar">

                    <div className="d-flex align-items-center gap-3">

                        <button
                            className="ems-mobile-toggle"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            <i className="bi bi-list"></i>
                        </button>

                        <div>
                            <h5>Employee Management System</h5>
                            <small>Administration Portal</small>
                        </div>

                    </div>

                    <div className="ems-topbar-actions">

                        <button className="ems-notification">
                            <i className="bi bi-bell"></i>
                        </button>

                        <div className="ems-user-info">
                            <div className="ems-avatar">AD</div>
                            <div>
                                <strong>Administrator</strong>
                                <small>Super Admin</small>
                            </div>
                        </div>

                    </div>

                </header>

                <section className="ems-page-content">
                    <Outlet />
                </section>

                <footer className="ems-footer">
                    <span>© 2026 EMS System</span>
                    <span>Powered by Laravel & React.js</span>
                </footer>

            </main>

        </div>
    );
}

export default AdminLayout;
