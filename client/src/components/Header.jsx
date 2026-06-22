import { NavLink, useNavigate } from 'react-router-dom';
import { useUsuario } from '../contexts/UsuarioContext';

function IconPainel() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="6" height="6" rx="1" />
      <rect x="9" y="1" width="6" height="6" rx="1" />
      <rect x="1" y="9" width="6" height="6" rx="1" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
    </svg>
  );
}

function IconDisciplinas() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="12" height="12" rx="1" />
      <line x1="2" y1="6" x2="14" y2="6" />
      <line x1="6" y1="6" x2="6" y2="14" />
    </svg>
  );
}

function IconTutor() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="8" r="6" />
      <circle cx="8" cy="8" r="2" />
      <line x1="8" y1="2" x2="8" y2="4" />
      <line x1="8" y1="12" x2="8" y2="14" />
      <line x1="2" y1="8" x2="4" y2="8" />
      <line x1="12" y1="8" x2="14" y2="8" />
    </svg>
  );
}

function IconPerfil() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="5" r="3" />
      <path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" />
    </svg>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const { logout } = useUsuario();

  function handleLogoClick() {
    navigate('/dashboard');
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="dashboard-header">
      <div className="dashboard-header-inner">
        <h1 className="dashboard-title" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          Academia <span>Portal do Aluno</span>
        </h1>

        <nav className="dashboard-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => isActive ? 'active' : ''}
            end
          >
            <IconPainel /> Painel
          </NavLink>

          <NavLink
            to="/disciplinas"
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <IconDisciplinas /> Disciplinas
          </NavLink>

          <NavLink
            to="/tutor"
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <IconTutor /> Tutor IA
          </NavLink>

          <NavLink
            to="/perfil"
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <IconPerfil /> Perfil
          </NavLink>

          <button className="header-logout-btn" onClick={handleLogout} title="Sair">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
              <polyline points="11 11 14 8 11 5" />
              <line x1="14" y1="8" x2="6" y2="8" />
            </svg>
            Sair
          </button>
        </nav>
      </div>
    </header>
  );
}
