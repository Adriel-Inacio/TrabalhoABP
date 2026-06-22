import { useUsuario } from '../contexts/UsuarioContext';
import DashboardLayout from '../components/DashboardLayout';
import Card, { CardBody, CardFooter, CardBadge, CardTitle, CardProgressBar } from '../components/Card';

function getMsg() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Bom dia';
  if (hora < 18) return 'Boa tarde';
  return 'Boa noite';
}

function getDataAtual() {
  const dias = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const agora = new Date();
  return `${dias[agora.getDay()]}, ${agora.getDate()} de ${meses[agora.getMonth()]} de ${agora.getFullYear()}`;
}

function getVencimento() {
  const diasRestantes = 5;
  if (diasRestantes < 0) {
    return { texto: `Venceu há ${Math.abs(diasRestantes)} dias`, cor: 'red' };
  }
  if (diasRestantes === 0) {
    return { texto: 'Vence hoje!', cor: '#e67e22' };
  }
  return { texto: `Próximo vencimento em ${diasRestantes} dias`, cor: '#999' };
}

const disciplinasDashboard = [
  {
    id: 1,
    badge: 'Em Progresso',
    titulo: 'Front-end',
    descricao: 'Aula 2: Conceitos do desenvolvimento Front-end e GIT + Github.',
    progresso: 65,
    btnId: 'Front',
  },
  {
    id: 2,
    badge: 'Em Progresso',
    titulo: 'UX Design',
    descricao: 'Aula 3: Usabilidade.',
    progresso: 25,
    btnId: 'Ux',
  },
];

const indicadores = [
  { id: 'tempo', label: 'Tempo de Estudo', valor: '12h 45m', sub: 'Esta semana' },
  { id: 'tarefas', label: 'Tarefas Pendentes', valor: '2', sub: null },
  { id: 'chats', label: 'Discussões com IA', valor: '8', sub: 'Tópicos ativos' },
];

export default function DashboardPage() {
  const { usuario } = useUsuario();
  const vencimento = getVencimento();

  const primeiroNome = usuario?.nome?.split(' ')[0] || 'Aluno';

  return (
    <DashboardLayout>
      <div className="dashboard-hero">
        <h2>{getMsg()}, {primeiroNome}.</h2>
        <p>{getDataAtual()}</p>
        <p>
          Bem-vindo de volta à sua sessão de estudo focado. Você tem 2 tarefas para esta semana e está atualmente adiantado em seu cronograma de leitura.
        </p>
      </div>

      {disciplinasDashboard.map((disc) => (
        <Card key={disc.id}>
          <CardBody>
            <CardBadge>{disc.badge}</CardBadge>
            <CardTitle>{disc.titulo}</CardTitle>
            <p>{disc.descricao}</p>
            <CardProgressBar progresso={disc.progresso} />
          </CardBody>
          <CardFooter>
            <button
              className="card-button"
              onClick={() => alert(`o botão [${disc.btnId}] foi clicado!`)}
            >
              Retomar Estudo →
            </button>
          </CardFooter>
        </Card>
      ))}

      <div className="card-group">
        {indicadores.map((ind, idx) => (
          <div key={ind.id} className="card card--33">
            <div className="card-body" style={{ width: '100%' }}>
              <span className="card-badge card-badge--title">{ind.label}</span>
              <h3 className="card-title">{ind.valor}</h3>
              {ind.id === 'tarefas' ? (
                <p style={{ color: vencimento.cor }}>{vencimento.texto}</p>
              ) : (
                <p>{ind.sub}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
