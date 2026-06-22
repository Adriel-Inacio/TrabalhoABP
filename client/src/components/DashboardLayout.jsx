import Header from './Header';
import { useUsuario } from '../contexts/UsuarioContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function DashboardLayout({ children }) {
  const { usuario } = useUsuario();
  const navigate = useNavigate();

  useEffect(() => {
    if (!usuario) {
      navigate('/');
    }
  }, [usuario, navigate]);

  if (!usuario) return null;

  return (
    <div className="dashboard-page">
      <Header />
      <div className="dashboard-body">
        {children}
      </div>
    </div>
  );
}
