import TurmaCard from '../components/TurmaCard'
import './DashboardGeral.css'

function DashboardGeral() {
    // Dados mockados das turmas (simulando o que viria do backend)
    const turmas = [
        {
            id: 'A1',
            nome: 'Turma A I',
            emocaoProfessor: { emoji: '😊', texto: 'Positivo' },
            emocaoAlunos: { emoji: '😄', texto: 'Positivo' },
            barulho: { emoji: '😌', texto: 'Baixo' },
            satisfacao: 75
        },
        {
            id: 'B1',
            nome: 'Turma B I',
            emocaoProfessor: { emoji: '😐', texto: 'Negativo' },
            emocaoAlunos: { emoji: '😠', texto: 'Negativa' },
            barulho: { emoji: '😡', texto: 'Alto' },
            satisfacao: 25
        },
        {
            id: 'C1',
            nome: 'Turma C I',
            emocaoProfessor: { emoji: '😐', texto: 'Neutro' },
            emocaoAlunos: { emoji: '😊', texto: 'Positivo' },
            barulho: { emoji: '😔', texto: 'Neutro' },
            satisfacao: 55
        },
        {
            id: 'A2',
            nome: 'Turma A II',
            emocaoProfessor: { emoji: '😠', texto: 'Negativo' },
            emocaoAlunos: { emoji: '😊', texto: 'Positivo' },
            barulho: { emoji: '😌', texto: 'Baixo' },
            satisfacao: 85
        },
        {
            id: 'B2',
            nome: 'Turma B II',
            emocaoProfessor: { emoji: '😊', texto: 'Positivo' },
            emocaoAlunos: { emoji: '😄', texto: 'Positivo' },
            barulho: { emoji: '😌', texto: 'Baixo' },
            satisfacao: 80
        },
        {
            id: 'C2',
            nome: 'Turma C II',
            emocaoProfessor: { emoji: '😐', texto: 'Negativo' },
            emocaoAlunos: { emoji: '😠', texto: 'Negativa' },
            barulho: { emoji: '😡', texto: 'Alto' },
            satisfacao: 30
        }
    ]

    return (
        <div className="dashboard">
            <div className="dashboard__grid">
                {turmas.map((turma) => (
                    <TurmaCard key={turma.id} turma={turma} />
                ))}
            </div>
        </div>
    )
}

export default DashboardGeral

