import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './MainLayout.css'

function MainLayout() {
    return (
        <div className="main-layout">
            <Sidebar />
            <div className="main-layout__content">
                <Header />
                <main className="main-layout__page">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default MainLayout

