import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import DashboardGeral from '../pages/DashboardGeral'
import DashboardTurma from '../pages/DashboardTurma'
import Upload from '../pages/Upload'
import MainLayout from '../layouts/MainLayout'

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Rota de Login (sem layout) */}
                <Route path="/login" element={<Login />} />

                {/* Rotas com layout (header + sidebar) */}
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<DashboardGeral />} />
                    <Route path="turma/:id" element={<DashboardTurma />} />
                    <Route path="upload" element={<Upload />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes

