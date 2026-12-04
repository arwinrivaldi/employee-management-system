import ModulePage from '../../../components/ModulePage';

function HariLibur(){
    return (
        <ModulePage
            title="Master Hari Libur"
            description="Pengelolaan kalender libur nasional dan perusahaan."
            icon="bi-calendar-event"
        >
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h6 className="fw-bold">Kalender Hari Libur</h6>

                    <div className="alert alert-info mb-0">
                        <i className="bi bi-info-circle me-2"></i>
                        Menunggu integrasi REST API Laravel.
                    </div>
                </div>
            </div>
        </ModulePage>
    );
}

export default HariLibur;