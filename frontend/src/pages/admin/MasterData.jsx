import { Link } from "react-router-dom";

const masterDataMenus = [ 
  {
    title : 'Departemen',
    description: 'Kelola departemen perusahaan',
    icon: 'bi-building',
    path: '/admin/master-data/departemen',
    color: 'primary'
  },
  {
    title: 'Jabatan',
    description: 'Kelola Jabatan dan Posisi Karyawan',
    icon: 'bi-briefcase',
    path: '/admin/master-data/jabatan',
    color: 'success'
  },
  {
    title: 'Lokasi Kantor',
    description: 'Mengatur Lokasi dan GPS radius Absensi',
    path: '/admin/master-data/lokasi-kantor',
    color: 'danger'
  },
  {
    title: "Shift Kerja",
    description: 'Atur Jadwal Karyawan kerja',
    path: '/admin/master-data/shift-kerja',
    color: 'warning'
  },
  {
    title: 'Hari Libur',
    description: 'Kelola Kalender untuk hari Libur Perusahaan maupun Tanggal Merah',
    path: '/admin/master-data/hari-libur',
    color: 'info'
  }
];

function MasterData(){
  return (
    <div className="container-fluid p-0">

            <div className="mb-4">
                <h4 className="fw-bold">
                    Master Data Management
                </h4>

                <p className="text-muted">
                    Kelola seluruh data utama Employee Management System.
                </p>
            </div>

            <div className="row g-4">

                {masterDataMenus.map((item, index) => (
                    <div className="col-md-6 col-xl-4" key={index}>

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body p-4">

                                <div className="d-flex justify-content-between align-items-start">

                                    <div className={`bg-${item.color}-subtle rounded-3 p-3`}>
                                        <i className={`bi ${item.icon} fs-3 text-${item.color}`}></i>
                                    </div>

                                    <i className="bi bi-arrow-up-right text-muted"></i>

                                </div>

                                <h5 className="fw-bold mt-4">
                                    {item.title}
                                </h5>

                                <p className="text-muted small">
                                    {item.description}
                                </p>

                                <Link
                                    to={item.path}
                                    className="btn btn-outline-primary btn-sm mt-2"
                                >
                                    Kelola Data
                                    <i className="bi bi-arrow-right ms-2"></i>
                                </Link>

                            </div>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default MasterData;