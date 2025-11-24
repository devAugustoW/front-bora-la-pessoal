import { Link, useLocation } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
    const location = useLocation()

    // Lista das turmas que aparecem na sidebar
    const turmas = [
        { id: 'A1', nome: 'Turma A I' },
        { id: 'B1', nome: 'Turma B I' },
        { id: 'C1', nome: 'Turma C I' },
        { id: 'A2', nome: 'Turma A II' },
        { id: 'B2', nome: 'Turma B II' },
        { id: 'C2', nome: 'Turma C II' },
        { id: 'A3', nome: 'Turma A III' },
        { id: 'B3', nome: 'Turma B III' },
        { id: 'C3', nome: 'Turma C III' },
    ]

    return (
        <aside className="sidebar">
            <div className="sidebar__header">
                <h1 className="sidebar__title">Bora Lá, Pessoal</h1>
            </div>

            <nav className="sidebar__nav">
                {turmas.map((turma) => {
                    const path = `/turma/${turma.id}`
                    const isActive = location.pathname === path

                    return (
                        <Link
                            key={turma.id}
                            to={path}
                            className={`sidebar__item ${isActive ? 'sidebar__item--active' : ''}`}
                        >
                            <span className="sidebar__icon">🎓</span>
                            <span>{turma.nome}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="sidebar__footer">
                <button className="sidebar__btn sidebar__btn--primary">
                    <span>➕</span>
                    Add Nova Aula
                </button>
                <button className="sidebar__btn">
                    Add Vídeo
                </button>
                <p className="sidebar__note">
                    Adicione o vídeo da turma para análises
                </p>
            </div>
        </aside>
    )
}

export default Sidebar

