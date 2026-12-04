
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import api from './services/api';

import AdminLayout from './layouts/AdminLayout';
import EmployeeLayout from './layouts/EmployeeLayout';

// AUTH
import Login from './pages/auth/Login';

// ADMIN PAGES
import Dashboard from './pages/admin/Dashboard';
import Karyawan from './pages/admin/Karyawan';
import MasterData from './pages/admin/MasterData';
import Approval from './pages/admin/Approval';
import Laporan from './pages/admin/Laporan';
import Settings from './pages/admin/Settings';

// MASTER DATA PAGES
import Departemen from './pages/admin/master-data/Departemen';
import Jabatan from './pages/admin/master-data/Jabatan';
import LokasiKantor from './pages/admin/master-data/LokasiKantor';
import ShiftKerja from './pages/admin/master-data/ShiftKerja';
import HariLibur from './pages/admin/master-data/HariLibur';

// EMPLOYEE PAGES
import Attendance from './pages/employee/Attendance';
import History from './pages/employee/History';
import Pengajuan from './pages/employee/Pengajuan';
import Profile from './pages/employee/Profile';

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* LOGIN */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* ADMIN PORTAL */}
                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >

                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="karyawan"
                        element={<Karyawan />}
                    />

                    <Route
                        path="master-data"
                        element={<MasterData />}
                    />

                    <Route
                        path="master-data/departemen"
                        element={<Departemen />}
                    />

                    <Route
                        path="master-data/jabatan"
                        element={<Jabatan />}
                    />

                    <Route
                        path="master-data/lokasi-kantor"
                        element={<LokasiKantor />}
                    />

                    <Route
                        path="master-data/shift-kerja"
                        element={<ShiftKerja />}
                    />

                    <Route
                        path="master-data/hari-libur"
                        element={<HariLibur />}
                    />

                    <Route
                        path="approval"
                        element={<Approval />}
                    />

                    <Route
                        path="laporan"
                        element={<Laporan />}
                    />

                    <Route
                        path="settings"
                        element={<Settings />}
                    />

                </Route>

                {/* EMPLOYEE PORTAL */}
                <Route
                    path="/employee"
                    element={<EmployeeLayout />}
                >

                    <Route
                        index
                        element={<Navigate to="attendance" replace />}
                    />

                    <Route
                        path="attendance"
                        element={<Attendance />}
                    />

                    <Route
                        path="history"
                        element={<History />}
                    />

                    <Route
                        path="pengajuan"
                        element={<Pengajuan />}
                    />

                    <Route
                        path="profile"
                        element={<Profile />}
                    />

                </Route>

                {/* DEFAULT */}
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                {/* PAGE NOT FOUND */}
                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
