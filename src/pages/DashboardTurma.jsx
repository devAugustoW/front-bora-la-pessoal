import { useParams } from 'react-router-dom'
import './DashboardTurma.css'

function DashboardTurma() {
    const { id } = useParams()

    return (
        <div className="dashboard-turma">
            <div className="dashboard-turma__header">
                <h2>Dashboard da Turma {id}</h2>
                <p className="dashboard-turma__subtitle">
                    Aqui você verá detalhes específicos da turma, gráficos de evolução e análises individuais.
                </p>
            </div>

            <div className="dashboard-turma__placeholder">
                <div className="dashboard-turma__icon">📊</div>
                <p>Conteúdo em desenvolvimento...</p>
                <p className="dashboard-turma__hint">
                    Esta página mostrará gráficos, análises de aulas individuais e histórico da turma.
                </p>
            </div>
        </div>
    )
}

export default DashboardTurma

