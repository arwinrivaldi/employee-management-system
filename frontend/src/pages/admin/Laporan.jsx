
import { useMemo, useState } from 'react';

const initialReports = [
    {
        id: 1,
        nip: 'EMP001',
        nama: 'Muhammad Arwin',
        departemen: 'Information Technology',
        tanggal: '2026-11-28',
        masuk: '07:55',
        pulang: '17:05',
        status: 'Hadir',
        durasi: '9 jam 10 menit'
    },
    {
        id: 2,
        nip: 'EMP002',
        nama: 'Andi Saputra',
        departemen: 'Human Resources',
        tanggal: '2026-11-28',
        masuk: '08:25',
        pulang: '17:00',
        status: 'Terlambat',
        durasi: '8 jam 35 menit'
    },
    {
        id: 3,
        nip: 'EMP003',
        nama: 'Siti Rahma',
        departemen: 'Finance',
        tanggal: '2026-11-28',
        masuk: '-',
        pulang: '-',
        status: 'Izin',
        durasi: '-'
    },
    {
        id: 4,
        nip: 'EMP004',
        nama: 'Budi Santoso',
        departemen: 'Operational',
        tanggal: '2026-11-28',
        masuk: '07:50',
        pulang: '17:10',
        status: 'Hadir',
        durasi: '9 jam 20 menit'
    },
    {
        id: 5,
        nip: 'EMP005',
        nama: 'Dewi Anggraini',
        departemen: 'Finance',
        tanggal: '2026-11-28',
        masuk: '-',
        pulang: '-',
        status: 'Sakit',
        durasi: '-'
    },
    {
        id: 6,
        nip: 'EMP006',
        nama: 'Rizky Pratama',
        departemen: 'Operational',
        tanggal: '2026-11-28',
        masuk: '-',
        pulang: '-',
        status: 'Alpha',
        durasi: '-'
    },
    {
        id: 7,
        nip: 'EMP007',
        nama: 'Nadia Putri',
        departemen: 'Information Technology',
        tanggal: '2026-11-27',
        masuk: '08:10',
        pulang: '17:00',
        status: 'Terlambat',
        durasi: '8 jam 50 menit'
    }
];

function Laporan() {

    const [reports] = useState(initialReports);

    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('Semua');
    const [filterDepartemen, setFilterDepartemen] = useState('Semua');

    const [startDate, setStartDate] = useState('2026-11-01');
    const [endDate, setEndDate] = useState('2026-11-30');

    const [currentPage, setCurrentPage] = useState(1);

    const perPage = 5;

    // FILTER DATA
    const filteredReports = useMemo(() => {

        return reports.filter(item => {

            const keyword = search.toLowerCase();

            const matchSearch =
                item.nama.toLowerCase().includes(keyword) ||
                item.nip.toLowerCase().includes(keyword);

            const matchStatus =
                filterStatus === 'Semua' ||
                item.status === filterStatus;

            const matchDepartemen =
                filterDepartemen === 'Semua' ||
                item.departemen === filterDepartemen;

            const matchDate =
                (!startDate || item.tanggal >= startDate) &&
                (!endDate || item.tanggal <= endDate);

            return (
                matchSearch &&
                matchStatus &&
                matchDepartemen &&
                matchDate
            );

        });

    }, [
        reports,
        search,
        filterStatus,
        filterDepartemen,
        startDate,
        endDate
    ]);

    // STATISTICS
    const totalHadir = filteredReports.filter(
        item => item.status === 'Hadir'
    ).length;

    const totalTerlambat = filteredReports.filter(
        item => item.status === 'Terlambat'
    ).length;

    const totalIzin = filteredReports.filter(
        item => item.status === 'Izin'
    ).length;

    const totalSakit = filteredReports.filter(
        item => item.status === 'Sakit'
    ).length;

    const totalAlpha = filteredReports.filter(
        item => item.status === 'Alpha'
    ).length;

    // PAGINATION
    const totalPages = Math.ceil(filteredReports.length / perPage);

    const paginatedReports = filteredReports.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );

    const resetFilter = () => {
        setSearch('');
        setFilterStatus('Semua');
        setFilterDepartemen('Semua');
        setStartDate('');
        setEndDate('');
        setCurrentPage(1);
    };

    // FORMAT DATE
    const formatDate = (date) => {
        if (!date) return '-';

        return new Date(`${date}T00:00:00`).toLocaleDateString(
            'id-ID',
            {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            }
        );
    };

    // EXPORT CSV UNTUK EXCEL
    const exportExcel = () => {

        const headers = [
            'NIP',
            'Nama Karyawan',
            'Departemen',
            'Tanggal',
            'Jam Masuk',
            'Jam Pulang',
            'Status',
            'Durasi'
        ];

        const rows = filteredReports.map(item => [
            item.nip,
            item.nama,
            item.departemen,
            item.tanggal,
            item.masuk,
            item.pulang,
            item.status,
            item.durasi
        ]);

        const csv = [
            headers,
            ...rows
        ].map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(';')
        ).join('\r\n');

        const blob = new Blob(
            ['\uFEFF' + csv],
            { type: 'text/csv;charset=utf-8;' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'laporan-kehadiran-ems.csv';

        link.click();

        URL.revokeObjectURL(url);
    };

    // EXPORT PDF MELALUI PRINT BROWSER
    const exportPDF = () => {
        window.print();
    };

    // STATUS BADGE
    const getStatusClass = (status) => {

        const classes = {
            Hadir: 'success',
            Terlambat: 'warning',
            Izin: 'info',
            Sakit: 'primary',
            Alpha: 'danger'
        };

        return classes[status] || 'secondary';
    };

    return (
        <div className="container-fluid p-0 ems-report">

            {/* HEADER */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">

                <div>
                    <h4 className="fw-bold mb-1">
                        Laporan Kehadiran
                    </h4>

                    <p className="text-muted small mb-0">
                        Monitoring dan rekapitulasi kehadiran karyawan.
                    </p>
                </div>

                <div className="d-flex gap-2 report-actions">

                    <button
                        className="btn btn-success btn-sm"
                        onClick={exportExcel}
                    >
                        <i className="bi bi-file-earmark-excel me-2"></i>
                        Export Excel
                    </button>

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={exportPDF}
                    >
                        <i className="bi bi-file-earmark-pdf me-2"></i>
                        Export PDF
                    </button>

                </div>

            </div>

            {/* STATISTICS */}
            <div className="row g-3 mb-4 report-statistics">

                <div className="col-md-4 col-xl">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <small className="text-muted">Total Data</small>
                                    <h3 className="fw-bold mt-2">
                                        {filteredReports.length}
                                    </h3>
                                </div>

                                <i className="bi bi-people fs-3 text-primary"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-xl">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <small className="text-muted">Hadir</small>
                                    <h3 className="fw-bold text-success mt-2">
                                        {totalHadir}
                                    </h3>
                                </div>

                                <i className="bi bi-check-circle fs-3 text-success"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-xl">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <small className="text-muted">Terlambat</small>
                                    <h3 className="fw-bold text-warning mt-2">
                                        {totalTerlambat}
                                    </h3>
                                </div>

                                <i className="bi bi-clock-history fs-3 text-warning"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-xl">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <small className="text-muted">Izin / Sakit</small>
                                    <h3 className="fw-bold text-info mt-2">
                                        {totalIzin + totalSakit}
                                    </h3>
                                </div>

                                <i className="bi bi-calendar-check fs-3 text-info"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-xl">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <small className="text-muted">Alpha</small>
                                    <h3 className="fw-bold text-danger mt-2">
                                        {totalAlpha}
                                    </h3>
                                </div>

                                <i className="bi bi-x-circle fs-3 text-danger"></i>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* FILTER */}
            <div className="card border-0 shadow-sm mb-4 report-filters">

                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <h6 className="fw-bold mb-0">
                            <i className="bi bi-funnel me-2 text-primary"></i>
                            Filter Laporan
                        </h6>

                        <button
                            className="btn btn-link btn-sm text-decoration-none"
                            onClick={resetFilter}
                        >
                            Reset Filter
                        </button>

                    </div>

                    <div className="row g-3">

                        <div className="col-md-6 col-xl-3">
                            <label className="form-label small fw-semibold">
                                Dari Tanggal
                            </label>

                            <input
                                type="date"
                                className="form-control form-control-sm"
                                value={startDate}
                                onChange={e => {
                                    setStartDate(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>

                        <div className="col-md-6 col-xl-3">
                            <label className="form-label small fw-semibold">
                                Sampai Tanggal
                            </label>

                            <input
                                type="date"
                                className="form-control form-control-sm"
                                value={endDate}
                                min={startDate || undefined}
                                onChange={e => {
                                    setEndDate(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>

                        <div className="col-md-6 col-xl-3">
                            <label className="form-label small fw-semibold">
                                Departemen
                            </label>

                            <select
                                className="form-select form-select-sm"
                                value={filterDepartemen}
                                onChange={e => {
                                    setFilterDepartemen(e.target.value);
                                    setCurrentPage(1);
                                }}
                            >
                                <option value="Semua">Semua Departemen</option>
                                <option value="Information Technology">Information Technology</option>
                                <option value="Human Resources">Human Resources</option>
                                <option value="Finance">Finance</option>
                                <option value="Operational">Operational</option>
                            </select>
                        </div>

                        <div className="col-md-6 col-xl-3">
                            <label className="form-label small fw-semibold">
                                Status Kehadiran
                            </label>

                            <select
                                className="form-select form-select-sm"
                                value={filterStatus}
                                onChange={e => {
                                    setFilterStatus(e.target.value);
                                    setCurrentPage(1);
                                }}
                            >
                                <option value="Semua">Semua Status</option>
                                <option value="Hadir">Hadir</option>
                                <option value="Terlambat">Terlambat</option>
                                <option value="Izin">Izin</option>
                                <option value="Sakit">Sakit</option>
                                <option value="Alpha">Alpha</option>
                            </select>
                        </div>

                    </div>

                </div>

            </div>

            {/* ATTENDANCE TABLE */}
            <div className="card border-0 shadow-sm report-table">

                <div className="card-body p-4">

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                        <div>
                            <h5 className="fw-bold mb-1">
                                Rekapitulasi Kehadiran
                            </h5>

                            <small className="text-muted">
                                Menampilkan {filteredReports.length} data laporan
                            </small>
                        </div>

                        <div className="report-search">
                            <i className="bi bi-search"></i>

                            <input
                                type="text"
                                placeholder="Cari nama atau NIP..."
                                value={search}
                                onChange={e => {
                                    setSearch(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>

                    </div>

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-light">
                                <tr>
                                    <th>No</th>
                                    <th>Karyawan</th>
                                    <th>Departemen</th>
                                    <th>Tanggal</th>
                                    <th>Jam Masuk</th>
                                    <th>Jam Pulang</th>
                                    <th>Status</th>
                                    <th>Durasi</th>
                                </tr>
                            </thead>

                            <tbody>

                                {paginatedReports.length > 0 ? (

                                    paginatedReports.map((item, index) => (

                                        <tr key={item.id}>

                                            <td>
                                                {(currentPage - 1) * perPage + index + 1}
                                            </td>

                                            <td>
                                                <strong>{item.nama}</strong>

                                                <small className="d-block text-muted">
                                                    {item.nip}
                                                </small>
                                            </td>

                                            <td>{item.departemen}</td>

                                            <td>{formatDate(item.tanggal)}</td>

                                            <td>{item.masuk}</td>

                                            <td>{item.pulang}</td>

                                            <td>
                                                <span className={`badge bg-${getStatusClass(item.status)}-subtle text-${getStatusClass(item.status)}`}>
                                                    {item.status}
                                                </span>
                                            </td>

                                            <td>{item.durasi}</td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="8" className="text-center py-5 text-muted">
                                            <i className="bi bi-inbox fs-2 d-block mb-2"></i>
                                            Data laporan tidak ditemukan.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                    {/* PAGINATION */}
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-3">

                        <small className="text-muted">
                            Halaman {totalPages === 0 ? 0 : currentPage} dari {totalPages}
                        </small>

                        <div className="d-flex gap-2">

                            <button
                                className="btn btn-outline-primary btn-sm"
                                disabled={currentPage <= 1}
                                onClick={() => setCurrentPage(prev => prev - 1)}
                            >
                                <i className="bi bi-chevron-left"></i>
                                Sebelumnya
                            </button>

                            <button
                                className="btn btn-outline-primary btn-sm"
                                disabled={currentPage >= totalPages}
                                onClick={() => setCurrentPage(prev => prev + 1)}
                            >
                                Berikutnya
                                <i className="bi bi-chevron-right ms-1"></i>
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Laporan;
