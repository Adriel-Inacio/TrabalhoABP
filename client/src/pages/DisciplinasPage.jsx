import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import DisciplinaCard from '../components/DisciplinaCard';
import { buscarDisciplinas } from '../services/disciplinasService';

export default function DisciplinasPage() {
  const [disciplinas, setDisciplinas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarDisciplinas() {
      try {
        const dados = await buscarDisciplinas();
        setDisciplinas(dados);
      } catch (e) {
        setErro('Não foi possível carregar as disciplinas. Tente novamente.');
      } finally {
        setCarregando(false);
      }
    }

    carregarDisciplinas();
  }, []);

  return (
    <DashboardLayout>
      <div className="dashboard-hero">
        <h2>Minhas Disciplinas</h2>
      </div>

      {carregando && (
        <div className="loading-state">
          <span>Carregando disciplinas...</span>
        </div>
      )}

      {erro && (
        <div className="erro-state">
          {erro}
        </div>
      )}

      {!carregando && !erro && (
        <div className="disciplinas-grid">
          {disciplinas.map((disciplina) => (
            <DisciplinaCard key={disciplina.id} disciplina={disciplina} />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
