import {useState, useEffect} from 'react';
import api from '../../services/api.js';
import StatCard from '../../components/StatCard.jsx';

function Dashboard() {

    const [karyawan, setKaryawan] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const response = await api.get('/karyawan');
            setKaryawan(response.data.data);
        } catch (error) {
            console.error('Dashboard API error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-page">

            <div className="welcome-banner">
                <div>
                    <h4>Welcome Back, Administrator! 👋</h4>
                    <p>
                        Berikut ringkasan informasi Employee Management
                        System hari ini.
                    </p>
                </div>

                <i className="bi bi-buildings"></i>
            </div>

            <div className="row g-3 mt-2">

                <div className="col-xl-4 col-md-6">
                    <StatCard
                        title="Total Karyawan"
                        value={loading ? '...' : karyawan.length}
                        icon="bi-people"
                        color="blue"
                        description="Total data terdaftar"
                    />
                </div>

                <div className="col-xl-4 col-md-6">
                    <StatCard
                        title="Backend System"
                        value="Laravel"
                        icon="bi-code-slash"
                        color="purple"
                        description="REST API"
                    />
                </div>

                <div className="col-xl-4 col-md-6">
                    <StatCard
                        title="Database"
                        value="PostgreSQL"
                        icon="bi-database"
                        color="green"
                        description="Database connected via API"
                    />
                </div>

            </div>

            <div className="content-card mt-4">

                <div className="section-heading">
                    <div>
                        <h5>Ringkasan Sistem</h5>
                        <p>Informasi aplikasi dan teknologi</p>
                    </div>
                </div>

                <div className="row g-3">

                    <div className="col-md-4">
                        <div className="system-info">
                            <i className="bi bi-window-stack"></i>
                            <div>
                                <strong>Frontend</strong>
                                <span>React.js + Vite</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="system-info">
                            <i className="bi bi-server"></i>
                            <div>
                                <strong>Backend</strong>
                                <span>Laravel REST API</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="system-info">
                            <i className="bi bi-database-check"></i>
                            <div>
                                <strong>Database</strong>
                                <span>PostgreSQL</span>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
}

                
                

export default Dashboard;