import ModulePage from '../../../components/ModulePage';

function LokasiKantor() {
    return (
        <ModulePage
            title="Master Lokasi Kantor"
            description="Pengaturan koordinat GPS dan radius geofencing."
            icon="bi-geo-alt"
        >
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h6 className="fw-bold">Konfigurasi Lokasi Kerja</h6>

                    <div className="alert alert-info mb-0">
                        <i className="bi bi-info-circle me-2"></i>
                        Modul GPS dan Geofencing akan diintegrasikan
                        dengan Laravel API pada tahap berikutnya.
                    </div>
                </div>
            </div>
        </ModulePage>
    );
}

export default LokasiKantor;
