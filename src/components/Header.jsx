import { useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
    const location = useLocation()

    // Define o título baseado na rota atual
    const getPageTitle = () => {
        if (location.pathname === '/dashboard') return 'Dashboard Geral'
        if (location.pathname.startsWith('/turma/')) {
            const turmaId = location.pathname.split('/')[2]
            return `Dashboard Turma ${turmaId}`
        }
        if (location.pathname === '/upload') return 'Upload de Vídeo'
        return 'Bora Lá, Pessoal'
    }

    return (
        <header className="header">
            <h2 className="header__title">{getPageTitle()}</h2>

            <div className="header__actions">
                <div className="header__search">
                    <span className="header__search-icon">🔍</span>
                    <input
                        type="text"
                        className="header__search-input"
                        placeholder="Pesquisar por turma"
                    />
                </div>

                <button className="header__icon-btn" title="Configurações">
                    ⚙️
                </button>

                <button className="header__icon-btn" title="Notificações">
                    🔔
                </button>

                <div className="header__avatar">
                    <img
                        src="https://i.pravatar.cc/150?img=12"
                        alt="Avatar do usuário"
                        className="header__avatar-img"
                    />
                </div>
            </div>
        </header>
    )
}

export default Header

