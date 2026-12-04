function statCard({ title, value, icon, color, description }) {
    return (
        <div className="stat-card">
            <div>
                <p>{title}</p>
                <h3>{value}</h3>
                <p>{description}</p>
            </div>
        </div>>

        <div className={`stat-icon ${color}`}>
            <i className={`bi ${icon}`}></i>
        </div>
    );
}

export default statCard;