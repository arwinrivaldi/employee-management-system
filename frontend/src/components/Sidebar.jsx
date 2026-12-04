
function Sidebar({ activePage, setActivePage }) {

    const menus = [
        {
            title: 'MAIN MENU',
            items: [
                { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2' },
                { id: 'karyawan', label: 'Data Karyawan', icon: 'bi-people' }
            ]
        },
        {
            title: 'SYSTEM',
            items: [
                { id: 'settings', label: 'Pengaturan', icon: 'bi-gear' }
            ]
        }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <div className="brand-icon">
                    <i className="bi bi-buildings"></i>
                </div>

                <div>
                    <h5>EMS System</h5>
                    <small>Employee Management</small>
                </div>
            </div>

            <div className="sidebar-menu">

                {menus.map((group) => (
                    <div key={group.title} className="menu-group">

                        <p className="menu-title">{group.title}</p>

                        {group.items.map((item) => (
                            <button
                                key={item.id}
                                className={`menu-item ${
                                    activePage === item.id ? 'active' : ''
                                }`}
                                onClick={() => setActivePage(item.id)}
                            >
                                <i className={`bi ${item.icon}`}></i>
                                <span>{item.label}</span>
                            </button>
                        ))}

                    </div>
                ))}

            </div>

            <div className="sidebar-footer">
                <div className="profile-avatar">AR</div>

                <div>
                    <strong>Administrator</strong>
                    <small>System Admin</small>
                </div>

                <i className="bi bi-three-dots-vertical ms-auto"></i>
            </div>

        </aside>
    );
}

export default Sidebar;
