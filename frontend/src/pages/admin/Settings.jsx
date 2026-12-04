
import { useState } from 'react';

function Settings() {

    const [activeTab, setActiveTab] = useState('company');

    const [company, setCompany] = useState({
        name: 'PT Employee Management System',
        email: 'hr@company.co.id',
        phone: '021-12345678',
        address: 'Jakarta, Indonesia',
        website: 'www.company.co.id'
    });

    const [attendance, setAttendance] = useState({
        clockIn: '08:00',
        clockOut: '17:00',
        tolerance: 15,
        workDays: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
    });

    const [location, setLocation] = useState({
        officeName: 'Kantor Pusat',
        latitude: '-6.2088',
        longitude: '106.8456',
        radius: 100,
        allowWFA: true,
        requireGPS: true
    });

    const [security, setSecurity] = useState({
        requireSelfie: true,
        requireQR: true,
        passwordLength: 8,
        sessionTimeout: 30,
        twoFactor: false
    });

    const [qrSettings, setQrSettings] = useState({
        type: 'dynamic',
        validity: 60,
        enabled: true
    });

    const [roles] = useState([
        {
            id: 1,
            name: 'Super Admin',
            description: 'Akses penuh seluruh sistem',
            users: 1
        },
        {
            id: 2,
            name: 'HR Administrator',
            description: 'Kelola karyawan, absensi dan pengajuan',
            users: 3
        },
        {
            id: 3,
            name: 'Operator',
            description: 'Mengelola operasional absensi',
            users: 2
        },
        {
            id: 4,
            name: 'Employee',
            description: 'Akses absensi dan profil pribadi',
            users: 25
        }
    ]);

    const tabs = [
        {
            id: 'company',
            label: 'Profil Perusahaan',
            icon: 'bi-building'
        },
        {
            id: 'attendance',
            label: 'Pengaturan Absensi',
            icon: 'bi-clock'
        },
        {
            id: 'location',
            label: 'Lokasi & Geofencing',
            icon: 'bi-geo-alt'
        },
        {
            id: 'access',
            label: 'Hak Akses',
            icon: 'bi-shield-lock'
        },
        {
            id: 'security',
            label: 'QR Code & Keamanan',
            icon: 'bi-qr-code'
        }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        alert(
            'Pengaturan berhasil diperbarui pada tampilan. ' +
            'Penyimpanan permanen akan aktif setelah integrasi Laravel API.'
        );
    };

    const toggleWorkDay = (day) => {
        setAttendance(prev => ({
            ...prev,
            workDays: prev.workDays.includes(day)
                ? prev.workDays.filter(item => item !== day)
                : [...prev.workDays, day]
        }));
    };

    return (
        <div className="container-fluid p-0 ems-settings">

            {/* HEADER */}
            <div className="mb-4">

                <h4 className="fw-bold mb-1">
                    Pengaturan Sistem
                </h4>

                <p className="text-muted small mb-0">
                    Kelola konfigurasi dan kebijakan Employee Management System.
                </p>

            </div>

            <div className="row g-4">

                {/* SIDEBAR SETTINGS */}
                <div className="col-xl-3 col-lg-4">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body p-3">

                            <h6 className="fw-bold mb-3 px-2">
                                System Configuration
                            </h6>

                            <div className="ems-settings-menu">

                                {tabs.map(tab => (

                                    <button
                                        key={tab.id}
                                        type="button"
                                        className={`ems-settings-tab ${
                                            activeTab === tab.id ? 'active' : ''
                                        }`}
                                        onClick={() => setActiveTab(tab.id)}
                                    >
                                        <i className={`bi ${tab.icon}`}></i>

                                        <span>{tab.label}</span>

                                        {activeTab === tab.id && (
                                            <i className="bi bi-chevron-right ms-auto"></i>
                                        )}
                                    </button>

                                ))}

                            </div>

                        </div>

                    </div>

                    <div className="card border-0 shadow-sm mt-3">
                        <div className="card-body p-3">

                            <div className="d-flex gap-2 align-items-center">

                                <i className="bi bi-info-circle text-primary fs-4"></i>

                                <div>
                                    <strong className="small">
                                        System Information
                                    </strong>

                                    <small className="d-block text-muted">
                                        EMS Version 1.0.0
                                    </small>
                                </div>

                            </div>

                        </div>
                    </div>

                </div>

                {/* SETTINGS CONTENT */}
                <div className="col-xl-9 col-lg-8">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body p-4">

                            <form onSubmit={handleSubmit}>

                                {/* =================================
                                    COMPANY PROFILE
                                ================================= */}

                                {activeTab === 'company' && (

                                    <div>

                                        <div className="ems-settings-heading">
                                            <h5>Profil Perusahaan</h5>
                                            <p>Informasi identitas perusahaan atau instansi.</p>
                                        </div>

                                        <div className="ems-company-logo mb-4">

                                            <div className="ems-company-logo-icon">
                                                <i className="bi bi-buildings"></i>
                                            </div>

                                            <div>
                                                <strong>Company Logo</strong>
                                                <small className="d-block text-muted">
                                                    Upload logo perusahaan pada tahap integrasi.
                                                </small>
                                            </div>

                                        </div>

                                        <div className="row g-3">

                                            <div className="col-md-6">
                                                <label className="form-label">
                                                    Nama Perusahaan
                                                </label>

                                                <input
                                                    className="form-control"
                                                    value={company.name}
                                                    onChange={e => setCompany({
                                                        ...company,
                                                        name: e.target.value
                                                    })}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">
                                                    Email Perusahaan
                                                </label>

                                                <input
                                                    type="email"
                                                    className="form-control"
                                                    value={company.email}
                                                    onChange={e => setCompany({
                                                        ...company,
                                                        email: e.target.value
                                                    })}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">
                                                    Nomor Telepon
                                                </label>

                                                <input
                                                    className="form-control"
                                                    value={company.phone}
                                                    onChange={e => setCompany({
                                                        ...company,
                                                        phone: e.target.value
                                                    })}
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">
                                                    Website
                                                </label>

                                                <input
                                                    className="form-control"
                                                    value={company.website}
                                                    onChange={e => setCompany({
                                                        ...company,
                                                        website: e.target.value
                                                    })}
                                                />
                                            </div>

                                            <div className="col-12">
                                                <label className="form-label">
                                                    Alamat Perusahaan
                                                </label>

                                                <textarea
                                                    className="form-control"
                                                    rows="3"
                                                    value={company.address}
                                                    onChange={e => setCompany({
                                                        ...company,
                                                        address: e.target.value
                                                    })}
                                                />
                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* =================================
                                    ATTENDANCE SETTINGS
                                ================================= */}

                                {activeTab === 'attendance' && (

                                    <div>

                                        <div className="ems-settings-heading">
                                            <h5>Pengaturan Absensi</h5>
                                            <p>Konfigurasi jadwal dan batas waktu kehadiran karyawan.</p>
                                        </div>

                                        <div className="row g-3">

                                            <div className="col-md-6">

                                                <label className="form-label">
                                                    Jam Masuk
                                                </label>

                                                <input
                                                    type="time"
                                                    className="form-control"
                                                    value={attendance.clockIn}
                                                    onChange={e => setAttendance({
                                                        ...attendance,
                                                        clockIn: e.target.value
                                                    })}
                                                    required
                                                />

                                            </div>

                                            <div className="col-md-6">

                                                <label className="form-label">
                                                    Jam Pulang
                                                </label>

                                                <input
                                                    type="time"
                                                    className="form-control"
                                                    value={attendance.clockOut}
                                                    onChange={e => setAttendance({
                                                        ...attendance,
                                                        clockOut: e.target.value
                                                    })}
                                                    required
                                                />

                                            </div>

                                            <div className="col-md-6">

                                                <label className="form-label">
                                                    Toleransi Keterlambatan
                                                </label>

                                                <div className="input-group">
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        className="form-control"
                                                        value={attendance.tolerance}
                                                        onChange={e => setAttendance({
                                                            ...attendance,
                                                            tolerance: e.target.value
                                                        })}
                                                    />

                                                    <span className="input-group-text">
                                                        Menit
                                                    </span>
                                                </div>

                                            </div>

                                            <div className="col-12 mt-4">

                                                <label className="form-label fw-semibold">
                                                    Hari Kerja
                                                </label>

                                                <div className="ems-days-grid">

                                                    {[
                                                        'Senin',
                                                        'Selasa',
                                                        'Rabu',
                                                        'Kamis',
                                                        'Jumat',
                                                        'Sabtu',
                                                        'Minggu'
                                                    ].map(day => (

                                                        <label
                                                            key={day}
                                                            className={`ems-day-option ${
                                                                attendance.workDays.includes(day)
                                                                    ? 'selected'
                                                                    : ''
                                                            }`}
                                                        >

                                                            <input
                                                                type="checkbox"
                                                                checked={attendance.workDays.includes(day)}
                                                                onChange={() => toggleWorkDay(day)}
                                                            />

                                                            {day}

                                                        </label>

                                                    ))}

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* =================================
                                    LOCATION SETTINGS
                                ================================= */}

                                {activeTab === 'location' && (

                                    <div>

                                        <div className="ems-settings-heading">
                                            <h5>Lokasi & Geofencing</h5>
                                            <p>Konfigurasi lokasi kantor dan kebijakan Work From Anywhere.</p>
                                        </div>

                                        <div className="alert alert-info small">
                                            <i className="bi bi-geo-alt me-2"></i>
                                            Koordinat berikut merupakan contoh konfigurasi. Sesuaikan dengan lokasi kantor sebenarnya.
                                        </div>

                                        <div className="row g-3">

                                            <div className="col-12">
                                                <label className="form-label">
                                                    Nama Lokasi
                                                </label>

                                                <input
                                                    className="form-control"
                                                    value={location.officeName}
                                                    onChange={e => setLocation({
                                                        ...location,
                                                        officeName: e.target.value
                                                    })}
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">
                                                    Latitude
                                                </label>

                                                <input
                                                    type="number"
                                                    step="any"
                                                    className="form-control"
                                                    value={location.latitude}
                                                    onChange={e => setLocation({
                                                        ...location,
                                                        latitude: e.target.value
                                                    })}
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">
                                                    Longitude
                                                </label>

                                                <input
                                                    type="number"
                                                    step="any"
                                                    className="form-control"
                                                    value={location.longitude}
                                                    onChange={e => setLocation({
                                                        ...location,
                                                        longitude: e.target.value
                                                    })}
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">
                                                    Radius Absensi
                                                </label>

                                                <div className="input-group">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        className="form-control"
                                                        value={location.radius}
                                                        onChange={e => setLocation({
                                                            ...location,
                                                            radius: e.target.value
                                                        })}
                                                    />

                                                    <span className="input-group-text">
                                                        Meter
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="col-12">

                                                <div className="ems-setting-switch">

                                                    <div>
                                                        <strong>GPS Verification</strong>
                                                        <small className="d-block text-muted">
                                                            Wajibkan deteksi lokasi saat melakukan absensi.
                                                        </small>
                                                    </div>

                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={location.requireGPS}
                                                        onChange={e => setLocation({
                                                            ...location,
                                                            requireGPS: e.target.checked
                                                        })}
                                                    />

                                                </div>

                                                <div className="ems-setting-switch">

                                                    <div>
                                                        <strong>Work From Anywhere (WFA)</strong>
                                                        <small className="d-block text-muted">
                                                            Izinkan karyawan melakukan absensi di luar kantor sesuai kebijakan WFA.
                                                        </small>
                                                    </div>

                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={location.allowWFA}
                                                        onChange={e => setLocation({
                                                            ...location,
                                                            allowWFA: e.target.checked
                                                        })}
                                                    />

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* =================================
                                    ROLE ACCESS
                                ================================= */}

                                {activeTab === 'access' && (

                                    <div>

                                        <div className="ems-settings-heading">
                                            <h5>Hak Akses Pengguna</h5>
                                            <p>Daftar role dan tingkat akses pengguna EMS.</p>
                                        </div>

                                        <div className="alert alert-warning small">
                                            <i className="bi bi-shield-exclamation me-2"></i>
                                            Perubahan hak akses sebenarnya harus divalidasi melalui Laravel Backend.
                                        </div>

                                        <div className="table-responsive">

                                            <table className="table table-hover align-middle">

                                                <thead className="table-light">
                                                    <tr>
                                                        <th>Role</th>
                                                        <th>Deskripsi</th>
                                                        <th>Jumlah User</th>
                                                        <th>Status</th>
                                                    </tr>
                                                </thead>

                                                <tbody>

                                                    {roles.map(role => (

                                                        <tr key={role.id}>

                                                            <td>
                                                                <strong>{role.name}</strong>
                                                            </td>

                                                            <td>
                                                                <small className="text-muted">
                                                                    {role.description}
                                                                </small>
                                                            </td>

                                                            <td>
                                                                {role.users}
                                                            </td>

                                                            <td>
                                                                <span className="badge bg-success-subtle text-success">
                                                                    Active
                                                                </span>
                                                            </td>

                                                        </tr>

                                                    ))}

                                                </tbody>

                                            </table>

                                        </div>

                                        <div className="alert alert-info small mt-3">
                                            Pengelolaan role dan permission akan dikembangkan menggunakan Role-Based Access Control (RBAC).
                                        </div>

                                    </div>

                                )}

                                {/* =================================
                                    QR & SECURITY
                                ================================= */}

                                {activeTab === 'security' && (

                                    <div>

                                        <div className="ems-settings-heading">
                                            <h5>QR Code & Keamanan</h5>
                                            <p>Atur metode verifikasi dan keamanan akun karyawan.</p>
                                        </div>

                                        <h6 className="fw-bold mb-3">
                                            QR Code Configuration
                                        </h6>

                                        <div className="row g-3 mb-4">

                                            <div className="col-md-6">

                                                <label className="form-label">
                                                    Tipe QR Code
                                                </label>

                                                <select
                                                    className="form-select"
                                                    value={qrSettings.type}
                                                    onChange={e => setQrSettings({
                                                        ...qrSettings,
                                                        type: e.target.value
                                                    })}
                                                >
                                                    <option value="static">Static QR Code</option>
                                                    <option value="dynamic">Dynamic QR Code</option>
                                                </select>

                                            </div>

                                            <div className="col-md-6">

                                                <label className="form-label">
                                                    Masa Berlaku QR
                                                </label>

                                                <div className="input-group">

                                                    <input
                                                        type="number"
                                                        min="1"
                                                        className="form-control"
                                                        value={qrSettings.validity}
                                                        onChange={e => setQrSettings({
                                                            ...qrSettings,
                                                            validity: e.target.value
                                                        })}
                                                    />

                                                    <span className="input-group-text">
                                                        Detik
                                                    </span>

                                                </div>

                                            </div>

                                            <div className="col-12">
                                                <div className="ems-setting-switch">

                                                    <div>
                                                        <strong>QR Attendance</strong>
                                                        <small className="d-block text-muted">
                                                            Aktifkan metode absensi menggunakan QR Code.
                                                        </small>
                                                    </div>

                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={qrSettings.enabled}
                                                        onChange={e => setQrSettings({
                                                            ...qrSettings,
                                                            enabled: e.target.checked
                                                        })}
                                                    />

                                                </div>
                                            </div>

                                        </div>

                                        <hr />

                                        <h6 className="fw-bold mb-3">
                                            Security Configuration
                                        </h6>

                                        <div className="row g-3">

                                            <div className="col-md-6">

                                                <label className="form-label">
                                                    Minimal Password
                                                </label>

                                                <div className="input-group">

                                                    <input
                                                        type="number"
                                                        min="8"
                                                        className="form-control"
                                                        value={security.passwordLength}
                                                        onChange={e => setSecurity({
                                                            ...security,
                                                            passwordLength: e.target.value
                                                        })}
                                                    />

                                                    <span className="input-group-text">
                                                        Karakter
                                                    </span>

                                                </div>

                                            </div>

                                            <div className="col-md-6">

                                                <label className="form-label">
                                                    Session Timeout
                                                </label>

                                                <div className="input-group">

                                                    <input
                                                        type="number"
                                                        min="1"
                                                        className="form-control"
                                                        value={security.sessionTimeout}
                                                        onChange={e => setSecurity({
                                                            ...security,
                                                            sessionTimeout: e.target.value
                                                        })}
                                                    />

                                                    <span className="input-group-text">
                                                        Menit
                                                    </span>

                                                </div>

                                            </div>

                                            <div className="col-12">

                                                <div className="ems-setting-switch">

                                                    <div>
                                                        <strong>Selfie Verification</strong>
                                                        <small className="d-block text-muted">
                                                            Wajibkan foto selfie saat absensi.
                                                        </small>
                                                    </div>

                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={security.requireSelfie}
                                                        onChange={e => setSecurity({
                                                            ...security,
                                                            requireSelfie: e.target.checked
                                                        })}
                                                    />

                                                </div>

                                                <div className="ems-setting-switch">

                                                    <div>
                                                        <strong>QR Verification</strong>
                                                        <small className="d-block text-muted">
                                                            Wajibkan verifikasi QR Code jika metode QR digunakan.
                                                        </small>
                                                    </div>

                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={security.requireQR}
                                                        onChange={e => setSecurity({
                                                            ...security,
                                                            requireQR: e.target.checked
                                                        })}
                                                    />

                                                </div>

                                                <div className="ems-setting-switch">

                                                    <div>
                                                        <strong>Two-Factor Authentication</strong>
                                                        <small className="d-block text-muted">
                                                            Tambahkan verifikasi dua langkah untuk akun.
                                                        </small>
                                                    </div>

                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={security.twoFactor}
                                                        onChange={e => setSecurity({
                                                            ...security,
                                                            twoFactor: e.target.checked
                                                        })}
                                                    />

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* ACTION BUTTONS */}
                                <div className="ems-settings-actions mt-4 pt-4">

                                    <button
                                        type="reset"
                                        className="btn btn-light border"
                                        onClick={() => window.location.reload()}
                                    >
                                        <i className="bi bi-arrow-counterclockwise me-2"></i>
                                        Reset
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        <i className="bi bi-check-circle me-2"></i>
                                        Simpan Pengaturan
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Settings;
