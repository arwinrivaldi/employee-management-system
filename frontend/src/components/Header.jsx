function Header({title, subtitle}) {
    return (
        <header className="top-header">

            <div>
                <h4>{title}</h4>
                <p>{subtitle}</p>
            </div>

            <div className="header-actions">

                <button className="header-icon" title="Notifications">
                    <i className="bi bi-bell"></i>
                    <span className="notification-dot"></span>
                </button>

                <div className="header-divider"></div>

                <div className="header-user">
                    <div className="profile-avatar">AR</div>

                    <div> 
                        <strong>Administrator</strong>
                        <small>System Admin</small>
                    </div>

                    <i className="bi bi-chevron-down ms-auto"></i>
                
                </div>

            </div>
        </header>
    );
}


export default Header;