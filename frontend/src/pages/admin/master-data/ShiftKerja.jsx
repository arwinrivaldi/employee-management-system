import ModulePage from '../../../components/ModulePage';

function ShiftKerja() {
    return (
        <ModulePage
            title="Master Shift Kerja"
            description="Pengaturan jadwal masuk, pulang dan toleransi keterlambatan."
            icon="bi-clock"
        >
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h6 className="fw-bold">Jadwal Shift</h6>

                    <div className="alert alert-info mb-0">
                        <i className="bi bi-info-circle me-2"></i>
                        Menunggu integrasi REST API Laravel.
                    </div>
                </div>
            </div>
        </ModulePage>
    );
}

export default ShiftKerja;