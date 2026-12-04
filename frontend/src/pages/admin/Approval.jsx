
import { useState } from 'react';

const initialApprovals = [
    {
        id: 1,
        nama: 'Muhammad Arwin',
        nip: 'EMP001',
        departemen: 'Information Technology',
        jenis: 'Cuti Tahunan',
        tanggal: '2026-11-28',
        sampai: '2026-11-29',
        alasan: 'Keperluan keluarga',
        status: 'Pending',
        diajukan: '2026-11-27'
    },
    {
        id: 2,
        nama: 'Andi Saputra',
        nip: 'EMP002',
        departemen: 'Human Resources',
        jenis: 'Sakit',
        tanggal: '2026-11-28',
        sampai: '2026-11-28',
        alasan: 'Sedang dalam kondisi sakit',
        status: 'Pending',
        diajukan: '2026-11-27'
    },
    {
        id: 3,
        nama: 'Siti Rahma',
        nip: 'EMP003',
        departemen: 'Finance',
        jenis: 'Izin',
        tanggal: '2026-11-29',
        sampai: '2026-11-29',
        alasan: 'Keperluan pribadi',
        status: 'Approved',
        diajukan: '2026-11-26'
    },
    {
        id: 4,
        nama: 'Budi Santoso',
        nip: 'EMP004',
        departemen: 'Operational',
        jenis: 'Tugas Luar',
        tanggal: '2026-11-30',
        sampai: '2026-11-30',
        alasan: 'Kunjungan ke lokasi proyek',
        status: 'Pending',
        diajukan: '2026-11-27'
    }
];

function Approval() {

    const [approvals, setApprovals] = useState(initialApprovals);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('Semua');
    const [filterJenis, setFilterJenis] = useState('Semua');
    const [selected, setSelected] = useState(null);

    const handleApproval = (id, status) => {

        const konfirmasi = window.confirm(
            `Apakah Anda yakin ingin ${status === 'Approved' ? 'menyetujui' : 'menolak'} pengajuan ini?`
        );

        if (!konfirmasi) return;

        setApprovals(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, status }
                    : item
            )
        );

        setSelected(null);
    };

    const filteredData = approvals.filter(item => {

        const keyword = search.toLowerCase();

        const matchSearch =
            item.nama.toLowerCase().includes(keyword) ||
            item.nip.toLowerCase().includes(keyword);

        const matchStatus =
            filterStatus === 'Semua' ||
            item.status === filterStatus;

        const matchJenis =
            filterJenis === 'Semua' ||
            item.jenis === filterJenis;

        return matchSearch && matchStatus && matchJenis;
    });

    const pending = approvals.filter(
        item => item.status === 'Pending'
    ).length;

    const approved = approvals.filter(
        item => item.status === 'Approved'
    ).length;

    const rejected = approvals.filter(
        item => item.status === 'Rejected'
    ).length;

    const statusBadge = status => {

        const classes = {
            Pending: 'bg-warning-subtle text-warning-emphasis',
            Approved: 'bg-success-subtle text-success',
            Rejected: 'bg-danger-subtle text-danger'
        };

        return classes[status] || 'bg-secondary-subtle text-secondary';
    };

    return (
        <div className="container-fluid p-0">

            {/* HEADER */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

                <div>
                    <h4 className="fw-bold mb-1">
                        Persetujuan Pengajuan
                    </h4>

                    <p className="text-muted small mb-0">
                        Kelola dan proses pengajuan karyawan.
                    </p>
                </div>

                <div className="badge bg-primary-subtle text-primary p-2">
                    <i className="bi bi-shield-check me-2"></i>
                    Administrator
                </div>

            </div>

            {/* STATISTICS */}
            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body d-flex justify-content-between align-items-center">

                            <div>
                                <p className="text-muted small mb-1">
                                    Menunggu Persetujuan
                                </p>

                                <h3 className="fw-bold mb-0">
                                    {pending}
                                </h3>
                            </div>

                            <div className="bg-warning-subtle rounded-3 p-3">
                                <i className="bi bi-hourglass-split fs-3 text-warning"></i>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body d-flex justify-content-between align-items-center">

                            <div>
                                <p className="text-muted small mb-1">
                                    Disetujui
                                </p>

                                <h3 className="fw-bold mb-0">
                                    {approved}
                                </h3>
                            </div>

                            <div className="bg-success-subtle rounded-3 p-3">
                                <i className="bi bi-check-circle fs-3 text-success"></i>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body d-flex justify-content-between align-items-center">

                            <div>
                                <p className="text-muted small mb-1">
                                    Ditolak
                                </p>

                                <h3 className="fw-bold mb-0">
                                    {rejected}
                                </h3>
                            </div>

                            <div className="bg-danger-subtle rounded-3 p-3">
                                <i className="bi bi-x-circle fs-3 text-danger"></i>
                            </div>

                        </div>
                    </div>
                </div>

            </div>

            {/* TABLE */}
            <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">

                        <div>
                            <h5 className="fw-bold mb-1">
                                Daftar Pengajuan
                            </h5>

                            <small className="text-muted">
                                Total {filteredData.length} pengajuan ditemukan
                            </small>
                        </div>

                        <div className="d-flex flex-wrap gap-2">

                            <input
                                type="text"
                                className="form-control form-control-sm"
                                placeholder="Cari nama / NIP..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />

                            <select
                                className="form-select form-select-sm"
                                value={filterStatus}
                                onChange={e => setFilterStatus(e.target.value)}
                            >
                                <option value="Semua">Semua Status</option>
                                <option value="Pending">Pending</option>
                                <option value="Approved">Approved</option>
                                <option value="Rejected">Rejected</option>
                            </select>

                            <select
                                className="form-select form-select-sm"
                                value={filterJenis}
                                onChange={e => setFilterJenis(e.target.value)}
                            >
                                <option value="Semua">Semua Jenis</option>
                                <option value="Cuti Tahunan">Cuti Tahunan</option>
                                <option value="Sakit">Sakit</option>
                                <option value="Izin">Izin</option>
                                <option value="Tugas Luar">Tugas Luar</option>
                            </select>

                        </div>

                    </div>

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-light">
                                <tr>
                                    <th>No</th>
                                    <th>Karyawan</th>
                                    <th>Jenis Pengajuan</th>
                                    <th>Tanggal</th>
                                    <th>Status</th>
                                    <th className="text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredData.length > 0 ? (

                                    filteredData.map((item, index) => (

                                        <tr key={item.id}>

                                            <td>{index + 1}</td>

                                            <td>
                                                <strong>{item.nama}</strong>
                                                <small className="d-block text-muted">
                                                    {item.nip}
                                                </small>
                                            </td>

                                            <td>{item.jenis}</td>

                                            <td>
                                                {item.tanggal}
                                                {item.sampai !== item.tanggal && (
                                                    <small className="d-block text-muted">
                                                        s/d {item.sampai}
                                                    </small>
                                                )}
                                            </td>

                                            <td>
                                                <span className={`badge ${statusBadge(item.status)}`}>
                                                    {item.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="d-flex justify-content-center gap-1">

                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        title="Detail"
                                                        onClick={() => setSelected(item)}
                                                    >
                                                        <i className="bi bi-eye"></i>
                                                    </button>

                                                    {item.status === 'Pending' && (
                                                        <>
                                                            <button
                                                                className="btn btn-sm btn-success"
                                                                title="Approve"
                                                                onClick={() => handleApproval(item.id, 'Approved')}
                                                            >
                                                                <i className="bi bi-check-lg"></i>
                                                            </button>

                                                            <button
                                                                className="btn btn-sm btn-danger"
                                                                title="Reject"
                                                                onClick={() => handleApproval(item.id, 'Rejected')}
                                                            >
                                                                <i className="bi bi-x-lg"></i>
                                                            </button>
                                                        </>
                                                    )}

                                                </div>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            <i className="bi bi-inbox fs-2 d-block mb-2"></i>
                                            Data pengajuan tidak ditemukan.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

            {/* DETAIL MODAL */}
            {selected && (

                <div className="ems-modal-overlay">

                    <div className="ems-modal-card">

                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <h5 className="fw-bold mb-0">
                                Detail Pengajuan
                            </h5>

                            <button
                                className="btn-close"
                                onClick={() => setSelected(null)}
                            ></button>

                        </div>

                        <div className="row g-3">

                            <div className="col-md-6">
                                <small className="text-muted">Nama Karyawan</small>
                                <p className="fw-semibold">{selected.nama}</p>
                            </div>

                            <div className="col-md-6">
                                <small className="text-muted">NIP</small>
                                <p className="fw-semibold">{selected.nip}</p>
                            </div>

                            <div className="col-md-6">
                                <small className="text-muted">Departemen</small>
                                <p className="fw-semibold">{selected.departemen}</p>
                            </div>

                            <div className="col-md-6">
                                <small className="text-muted">Jenis Pengajuan</small>
                                <p className="fw-semibold">{selected.jenis}</p>
                            </div>

                            <div className="col-md-6">
                                <small className="text-muted">Tanggal Mulai</small>
                                <p className="fw-semibold">{selected.tanggal}</p>
                            </div>

                            <div className="col-md-6">
                                <small className="text-muted">Tanggal Selesai</small>
                                <p className="fw-semibold">{selected.sampai}</p>
                            </div>

                            <div className="col-12">
                                <small className="text-muted">Alasan Pengajuan</small>
                                <p className="fw-semibold">{selected.alasan}</p>
                            </div>

                            <div className="col-12">
                                <small className="text-muted">Status</small>
                                <div>
                                    <span className={`badge ${statusBadge(selected.status)}`}>
                                        {selected.status}
                                    </span>
                                </div>
                            </div>

                        </div>

                        <div className="d-flex justify-content-end gap-2 mt-4">

                            <button
                                className="btn btn-secondary btn-sm"
                                onClick={() => setSelected(null)}
                            >
                                Tutup
                            </button>

                            {selected.status === 'Pending' && (
                                <>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleApproval(selected.id, 'Rejected')}
                                    >
                                        Reject
                                    </button>

                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={() => handleApproval(selected.id, 'Approved')}
                                    >
                                        Approve
                                    </button>
                                </>
                            )}

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Approval;
