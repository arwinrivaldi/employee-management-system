import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login(){
    const navigate = useNavigate();

    const [ showPassword, setShowPassword ] = useState(false);
    const [ email, setEmail] = useState('');
    const [ password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !password){
            alert('Email dan Password wajib diisi');
            return;
        }

        alert('UI Login berhasil diuji, Autentikasi Laravel Backend belum Aktif.');

        // Hapus Navigasi demo ketika login API sudah diimplementasikan
        navigate('admin/dashboard');
    };


    return (
        <div className="ems-login-page">

            <div className="ems-login-card">

                <div className="ems-login-logo">
                    <i className="bi bi-buildings"></i>
                </div>

                <h3>Welcome to EMS</h3>

                <p>Employee Management System</p>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Email Address
                        </label>

                        <div className="ems-input-group">
                            <i className="bi bi-envelope"></i>

                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>

                    </div>

                    <div className="mb-4">

                        <label className="form-label">
                            Password
                        </label>

                        <div className="ems-input-group">
                            <i className="bi bi-lock"></i>

                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-control"
                                placeholder="Enter your password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={`bi ${
                                    showPassword
                                        ? 'bi-eye-slash'
                                        : 'bi-eye'
                                }`}></i>
                            </button>
                        </div>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Sign In
                        <i className="bi bi-arrow-right ms-2"></i>
                    </button>

                </form>

                <div className="ems-login-footer">
                    © 2026 Employee Management System
                </div>

            </div>

        </div>
    );
}

export default Login;