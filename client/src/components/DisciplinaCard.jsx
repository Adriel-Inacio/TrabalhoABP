export default function DisciplinaCard({ disciplina }) {
  const { nome, professor, status, progresso } = disciplina;

  const badgeVariant = status === 'Em Curso' ? '' : 'gray';
  const labelProgresso = status === 'Próximo Semestre' ? 'Disponibilidade' : 'Progresso';

  return (
    <div className="disciplina-card">
      <div className="disciplina-card-header">
        <div>
          <h3 className="disciplina-nome">{nome}</h3>
          <p className="disciplina-professor">{professor}</p>
        </div>
        <span className={`card-badge ${badgeVariant === 'gray' ? 'card-badge--gray' : ''}`}>
          {status}
        </span>
      </div>

      <div className="disciplina-progresso-label">
        <span>{labelProgresso}</span>
        <span>{progresso}%</span>
      </div>

      <div className="card-progress-bar">
        <div
          className="card-progress-fill"
          style={{ width: `${progresso}%` }}
        />
      </div>

      <button className="disciplina-btn">
        Acessar Disciplina
      </button>
    </div>
  );
}
