function Profile(){
    return(
        <div className="container-fluid p-0">

            <h4 className="fw-bold">Profil Saya</h4>

            <p className="text-muted">
                Informasi data diri dan pengaturan akun.
            </p>

            <div className="card border-0 shadow-sm">
                <div className="card-body">

                    <div className="d-flex align-items-center gap-3 mb-4">
                        <div className="ems-avatar">
                            AR
                        </div>

                        <div>
                            <h6 className="fw-bold mb-1">
                                Employee User
                            </h6>
                            <small className="text-muted">
                                Employee
                            </small>
                        </div>
                    </div>

                    <div className="alert alert-info mb-0">
                        Informasi profil akan diambil dari
                        database karyawan melalui Laravel API.
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Profile;