import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";



function EmployeeLayout() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const menus = [
        {
            path: '/employee/attendance',
            label: 'Beranda / Absensi',
            icon: 'bi-house-door'
        },
        {
            path: '/employee/history',
            label: 'Riwayat Kehadiran',
            icon: 'bi-clock-history'
        },
        {
            path: '/employee/pengajuan',
            label: 'Izin & Cuti',
            icon: 'bi-calendar-check'
        },
        {
            path: '/employee/profile',
            label: 'Profil Saya',
            icon: 'bi-person-circle'
        }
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
                        <small>Employee Portal</small>
                    </div>
                </div>

                <div className="ems-sidebar-content">

                    <p className="ems-menu-label">
                        EMPLOYEE MENU
                    </p>

                    {menus.map(item => (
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
                    <div className="ems-avatar">AR</div>

                    <div>
                        <strong>Employee User</strong>
                        <small>Employee</small>
                    </div>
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
                            <h5>Employee Self Service</h5>
                            <small>Welcome to EMS Employee Portal</small>
                        </div>

                    </div>

                    <div className="ems-user-info">
                        <div className="ems-avatar">AR</div>

                        <div>
                            <strong>Employee User</strong>
                            <small>Employee</small>
                        </div>
                    </div>

                </header>

                <section className="ems-page-content">
                    <Outlet />
                </section>

                <footer className="ems-footer">
                    <span>© 2026 EMS System</span>
                    <span>Employee Self Service</span>
                </footer>

            </main>

        </div>
    );
}

export default EmployeeLayout;