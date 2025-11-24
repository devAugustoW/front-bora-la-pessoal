import './TurmaCard.css'

function TurmaCard({ turma }) {
    // Define a cor da barra de satisfação baseada no nível
    const getSatisfacaoClass = () => {
        if (turma.satisfacao >= 70) return 'turma-card__satisfacao-bar--green'
        if (turma.satisfacao >= 40) return 'turma-card__satisfacao-bar--yellow'
        return 'turma-card__satisfacao-bar--red'
    }

    return (
        <div className="turma-card">
            <h3 className="turma-card__title">{turma.nome}</h3>

            <div className="turma-card__row">
                <div className="turma-card__icon turma-card__icon--professor">
                    👤
                </div>
                <div className="turma-card__info">
                    <span className="turma-card__label">Emoção do Professor:</span>
                </div>
                <div className="turma-card__emoji">
                    {turma.emocaoProfessor.emoji}
                </div>
                <span className="turma-card__value">{turma.emocaoProfessor.texto}</span>
            </div>

            <div className="turma-card__row">
                <div className="turma-card__icon turma-card__icon--alunos">
                    👥
                </div>
                <div className="turma-card__info">
                    <span className="turma-card__label">Emoção dos Alunos:</span>
                </div>
                <div className="turma-card__emoji">
                    {turma.emocaoAlunos.emoji}
                </div>
                <span className="turma-card__value">{turma.emocaoAlunos.texto}</span>
            </div>

            <div className="turma-card__row">
                <div className="turma-card__icon turma-card__icon--barulho">
                    🔊
                </div>
                <div className="turma-card__info">
                    <span className="turma-card__label">Média de Barulho:</span>
                </div>
                <div className="turma-card__emoji">
                    {turma.barulho.emoji}
                </div>
                <span className="turma-card__value">{turma.barulho.texto}</span>
            </div>

            <div className="turma-card__row turma-card__row--satisfacao">
                <div className="turma-card__icon turma-card__icon--satisfacao">
                    🔒
                </div>
                <div className="turma-card__info">
                    <span className="turma-card__label">Nível de Satisfação</span>
                </div>
                <div className="turma-card__satisfacao">
                    <div className="turma-card__satisfacao-bg">
                        <div
                            className={`turma-card__satisfacao-bar ${getSatisfacaoClass()}`}
                            style={{ width: `${turma.satisfacao}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TurmaCard

