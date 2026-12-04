function Attendance(){
    return (
        <div className="container-fluid p-0">

            <div className="mb-4">
                <h4 className="fw-bold">Beranda / Absensi</h4>
                <p className="text-muted">
                    Selamat datang di Employee Attendance System.
                </p>
            </div>

            <div className="row g-3">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-3">
                        <i className="bi bi-clock-history fs-3 text-primary"></i>
                        <h6 className="mt-3">Jam Masuk</h6>
                        <h4>--:--</h4>
                        <small className="text-muted">Belum melakukan absensi</small>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-3">
                        <i className="bi bi-geo-alt fs-3 text-success"></i>
                        <h6 className="mt-3">Lokasi GPS</h6>
                        <p className="text-muted mb-0">
                            Menunggu akses lokasi
                        </p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-3">
                        <i className="bi bi-calendar-check fs-3 text-warning"></i>
                        <h6 className="mt-3">Status Kehadiran</h6>
                        <h5>Belum Absen</h5>
                    </div>
                </div>

            </div>

            <div className="card border-0 shadow-sm mt-4">
                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Attendance Check
                    </h5>

                    <p className="text-muted">
                        Fitur Clock In dan Clock Out akan menggunakan
                        GPS, selfie dan QR Code.
                    </p>

                    <div className="d-flex flex-wrap gap-2">

                        <button
                            className="btn btn-primary"
                            disabled
                        >
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Clock In
                        </button>

                        <button
                            className="btn btn-outline-danger"
                            disabled
                        >
                            <i className="bi bi-box-arrow-right me-2"></i>
                            Clock Out
                        </button>

                    </div>

                    <div className="alert alert-info mt-3 mb-0">
                        Integrasi absensi sedang dalam tahap pengembangan.
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Attendance;