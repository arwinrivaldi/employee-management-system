import ModulePage from '../../../components/ModulePage';

function Jabatan(){

    return (
        <ModulePage
            title="Master Jabatan"
            description="Pengelolaan jabatan dan posisi karyawan."
            icon="bi-briefcase"
        >
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h6 className="fw-bold">Data Jabatan</h6>

                    <div className="alert alert-info mb-0">
                        <i className="bi bi-info-circle me-2"></i>
                        Menunggu integrasi REST API Laravel.
                    </div>
                </div>
            </div>
        </ModulePage>
    );
}

export default Jabatan;