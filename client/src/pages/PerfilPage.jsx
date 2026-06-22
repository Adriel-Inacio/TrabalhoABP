import { useState } from 'react';
import { useUsuario } from '../contexts/UsuarioContext';
import DashboardLayout from '../components/DashboardLayout';

function getIniciais(nome) {
  if (!nome) return 'A';
  const partes = nome.trim().split(' ');
  if (partes.length === 1) return partes[0][0].toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

const TABS = ['Dados Pessoais', 'Configurações', 'Segurança'];

export default function PerfilPage() {
  const { usuario } = useUsuario();
  const [tabAtiva, setTabAtiva] = useState('Dados Pessoais');

  const iniciais = getIniciais(usuario?.nome);

  return (
    <DashboardLayout>
      <div className="perfil-header">
        <div className="perfil-avatar">{iniciais}</div>
        <div>
          <h2 className="perfil-nome">{usuario?.nome || 'Aluno'}</h2>
          <p className="perfil-subtitulo">
            {usuario?.curso || 'Engenharia de Software'} • {usuario?.periodo || '3º Ano'}
          </p>
        </div>
      </div>

      <div className="perfil-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`perfil-tab ${tabAtiva === tab ? 'active' : ''}`}
            onClick={() => setTabAtiva(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {tabAtiva === 'Dados Pessoais' && (
        <div className="perfil-dados-tabela">
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Nome Completo</span>
            <span className="perfil-dados-valor">{usuario?.nome || '—'}</span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Nome de Preferência</span>
            <span className="perfil-dados-valor">
              {usuario?.nome?.split(' ')[0] || '—'}
            </span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Endereço de E-mail</span>
            <span className="perfil-dados-valor">{usuario?.email || '—'}</span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Matrícula / CPF</span>
            <span className="perfil-dados-valor">{usuario?.cpf || '***.***.***-89'}</span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Número de Telefone</span>
            <span
              className={`perfil-dados-valor ${!usuario?.telefone || usuario.telefone === 'Não fornecido' ? 'perfil-dados-valor--vazio' : ''}`}
            >
              {usuario?.telefone || 'Não fornecido'}
            </span>
          </div>
        </div>
      )}

      {tabAtiva === 'Configurações' && (
        <div className="perfil-dados-tabela">
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Idioma</span>
            <span className="perfil-dados-valor">Português (Brasil)</span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Notificações por e-mail</span>
            <span className="perfil-dados-valor">Ativadas</span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Tema</span>
            <span className="perfil-dados-valor">Claro</span>
          </div>
        </div>
      )}

      {tabAtiva === 'Segurança' && (
        <div className="perfil-dados-tabela">
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Senha</span>
            <span className="perfil-dados-valor">••••••••</span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Autenticação em dois fatores</span>
            <span className="perfil-dados-valor perfil-dados-valor--vazio">Não configurada</span>
          </div>
          <div className="perfil-dados-linha">
            <span className="perfil-dados-label">Último acesso</span>
            <span className="perfil-dados-valor">Hoje</span>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
