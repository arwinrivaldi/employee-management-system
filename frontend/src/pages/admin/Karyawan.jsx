
import { useEffect, useState } from 'react';
import api from '../../services/api';

function Karyawan() {

    const [karyawan, setKaryawan] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const [form, setForm] = useState({
        nama: '',
        email: '',
        alamat: '',
        umur: '',
        jabatan: ''
    });

    const loadKaryawan = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await api.get('/karyawan');
            setKaryawan(response.data.data);

        } catch (err) {
            console.error(err);
            setError('Gagal mengambil data karyawan dari server.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadKaryawan();
    }, []);

    const openAddModal = () => {
        setEditId(null);
        setForm({
            nama: '',
            email: '',
            alamat: '',
            umur: '',
            jabatan: ''
        });
        setError('');
        setShowModal(true);
    };

    const openEditModal = (item) => {
        setEditId(item.id);
        setForm({
            nama: item.nama,
            email: item.email,
            alamat: item.alamat,
            umur: item.umur,
            jabatan: item.jabatan
        });
        setError('');
        setShowModal(true);
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            if (editId) {
                await api.put(`/karyawan/${editId}`, form);
                alert('Data karyawan berhasil diperbarui!');
            } else {
                await api.post('/karyawan', form);
                alert('Data karyawan berhasil ditambahkan!');
            }

            setShowModal(false);
            await loadKaryawan();

        } catch (err) {
            console.error(err);

            const errors = err.response?.data?.errors;

            if (errors) {
                setError(Object.values(errors).flat().join(' '));
            } else {
                setError(
                    err.response?.data?.message ||
                    'Terjadi kesalahan saat menyimpan data.'
                );
            }
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Apakah kamu yakin ingin menghapus data karyawan ini?'
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/karyawan/${id}`);
            alert('Data karyawan berhasil dihapus!');
            await loadKaryawan();

        } catch (err) {
            console.error(err);
            alert('Gagal menghapus data karyawan.');
        }
    };

    const filteredData = karyawan.filter((item) => {

        const keyword = search.toLowerCase().trim();

        const nama = String(item.nama ?? '').toLowerCase();
        const email = String(item.email ?? '').toLowerCase();
        const alamat = String(item.alamat ?? '').toLowerCase();
        const umur = String(item.umur ?? '').toLowerCase();
        const jabatan = String(item.jabatan ?? '').toLowerCase();
    
        return (
            nama.includes(keyword) ||
            email.includes(keyword) ||
            alamat.includes(keyword) ||
            umur.includes(keyword) ||
            jabatan.includes(keyword)
        );
    });
 
    return (
        <div className="employee-page">

            {/* PAGE TITLE */}
            <div className="page-heading">
                <div>
                    <h4>Data Karyawan</h4>
                    <p>Kelola seluruh informasi data karyawan perusahaan.</p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={openAddModal}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Tambah Karyawan
                </button>
            </div>

            {/* TABLE CARD */}
            <div className="content-card">

                <div className="table-toolbar">

                    <div>
                        <h5>Daftar Karyawan</h5>
                        <small>
                            Total {karyawan.length} data karyawan
                        </small>
                    </div>

                    <div className="toolbar-actions">

                        <div className="search-box">
                            <i className="bi bi-search"></i>

                            <input
                                type="text"
                                placeholder="Cari karyawan..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <button
                            className="btn btn-light border"
                            onClick={loadKaryawan}
                            title="Refresh data"
                            disabled={loading}
                        >
                            <i className="bi bi-arrow-clockwise"></i>
                        </button>

                    </div>

                </div>

                {error && !showModal && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <div className="table-responsive">

                    <table className="table employee-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nama Karyawan</th>
                                <th>Email</th>
                                <th>Alamat</th>
                                <th>Umur</th>
                                <th>Jabatan</th>
                                <th>Status</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-5">
                                        <div className="spinner-border text-primary"></div>
                                        <p className="mt-2 mb-0">Memuat data...</p>
                                    </td>
                                </tr>
                            ) : filteredData.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-5">
                                        <i className="bi bi-inbox empty-icon"></i>
                                        <p className="mt-2 mb-0">
                                            Data karyawan tidak ditemukan.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                filteredData.map((item) => (
                                    <tr key={item.id}>

                                        <td>#{item.id}</td>

                                        <td>
                                            <div className="employee-name">
                                                <div className="employee-avatar">
                                                    {(item.nama ?? 'K').charAt(0).toUpperCase()}
                                                </div>

                                                <strong>{item.nama ?? '-'}</strong>
                                            </div>
                                        </td>

                                        <td>{item.email ?? '-'}</td>

                                        <td>{item.alamat ?? '-'}</td>

                                        <td>{item.umur ?? '-'}</td>

                                        <td>{item.jabatan ?? '-'}</td>

                                        <td>
                                            <span className="status-badge">
                                                <i className="bi bi-circle-fill"></i>
                                                Terdaftar
                                            </span>
                                        </td>

                                        <td>
                                            <div className="action-buttons">

                                                <button
                                                    className="btn-action edit"
                                                    title="Edit"
                                                    onClick={() => openEditModal(item)}
                                                >
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>

                                                <button
                                                    className="btn-action delete"
                                                    title="Hapus"
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <i className="bi bi-trash3"></i>
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

                <div className="table-footer">
                    Menampilkan {filteredData.length} dari {karyawan.length} data
                </div>

            </div>

            {/* MODAL FORM */}
            {showModal && (
                <div className="modal-overlay">

                    <div className="custom-modal">

                        <div className="modal-header-custom">

                            <div>
                                <h5>
                                    {editId ? 'Edit Karyawan' : 'Tambah Karyawan'}
                                </h5>

                                <small>
                                    Lengkapi informasi karyawan berikut.
                                </small>
                            </div>

                            <button
                                className="modal-close"
                                onClick={() => setShowModal(false)}
                                type="button"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="modal-body-custom">

                                {error && (
                                    <div className="alert alert-danger">
                                        {error}
                                    </div>
                                )}

                                <div className="mb-3">
                                    <label className="form-label">
                                        Nama Karyawan
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="nama"
                                        value={form.nama}
                                        onChange={handleChange}
                                        placeholder="Masukkan nama karyawan"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="nama@email.com"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Alamat
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="alamat"
                                        value={form.alamat}
                                        onChange={handleChange}
                                        placeholder="Masukkan alamat"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Umur
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="umur"
                                        value={form.umur}
                                        onChange={handleChange}
                                        placeholder="Masukkan umur"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Jabatan
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="jabatan"
                                        value={form.jabatan}
                                        onChange={handleChange}
                                        placeholder="Masukkan jabatan"
                                        required
                                    />
                                </div>

                            </div>

                            <div className="modal-footer-custom">

                                <button
                                    type="button"
                                    className="btn btn-light border"
                                    onClick={() => setShowModal(false)}
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Menyimpan...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-check-lg me-2"></i>
                                            Simpan Data
                                        </>
                                    )}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Karyawan;
