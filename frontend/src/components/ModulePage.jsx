
function ModulePage({
    title,
    description,
    icon = 'bi-grid',
    children
}) {
    return (
        <div className="container-fluid p-0">

            {/* HEADER */}
            <div className="d-flex align-items-center gap-3 mb-4">

                <div className="bg-primary-subtle rounded-3 p-3">
                    <i className={`bi ${icon} fs-3 text-primary`}></i>
                </div>

                <div>
                    <h4 className="fw-bold mb-1">
                        {title}
                    </h4>

                    <p className="text-muted small mb-0">
                        {description}
                    </p>
                </div>

            </div>

            {/* CONTENT */}
            <div className="module-content">
                {children}
            </div>

        </div>
    );
}

export default ModulePage;
