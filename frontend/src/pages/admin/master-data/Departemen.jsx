import ModulePage from '../../../components/ModulePage';

function Departemen(){
    return (
        <ModulePage
            title="Master Departemen"
            description="Pengelolaan data departemen perusahaan."
            icon="bi-building"
        >
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h6 className="fw-bold">Data Departemen</h6>
                    <p className="text-muted small">
                        Modul pengelolaan departemen.
                    </p>

                    <div className="alert alert-info mb-0">
                        <i className="bi bi-info-circle me-2"></i>
                        Menunggu integrasi REST API Laravel.
                    </div>
                </div>
            </div>
        </ModulePage>
    );
}

export default Departemen;