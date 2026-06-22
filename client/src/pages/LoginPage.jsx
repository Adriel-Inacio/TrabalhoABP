import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import { useUsuario } from '../contexts/UsuarioContext';
import { loginUsuario } from '../services/authService';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useUsuario();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [carregando, setCarregando] = useState(false);

  function validar() {
    const novosErros = {};

    if (!email.trim()) {
      novosErros.email = 'O e-mail é obrigatório.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      novosErros.email = 'Informe um e-mail válido.';
    }

    if (!senha.trim()) {
      novosErros.senha = 'A senha é obrigatória.';
    } else if (senha.length < 3) {
      novosErros.senha = 'A senha deve ter pelo menos 3 caracteres.';
    }

    return novosErros;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErroGeral('');

    const novosErros = validar();
    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) return;

    setCarregando(true);

    try {
      const dadosUsuario = await loginUsuario(email, senha);
      login(dadosUsuario);
      navigate('/dashboard');
    } catch (error) {
      setErroGeral('Não foi possível conectar ao servidor. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="auth-container">
      <aside className="auth-aside">
        <p>
          Educação não é aprendizado de fatos, mas o treinamento da mente para pensar.
          <span>Albert Einstein</span>
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-form-box">
          <h1>Bem-vindo de volta</h1>
          <p>Por favor, insira suas credenciais para acessar seu painel acadêmico</p>

          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="Endereço de e-mail"
              id="email"
              type="email"
              placeholder="user@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              erro={erros.email}
            />

            <InputField
              label="Senha"
              id="senha"
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              erro={erros.senha}
              linkLabel="Esqueceu?"
              onLinkClick={() => navigate('/recuperar-senha')}
            />

            {erroGeral && <span className="form-error" style={{ marginTop: 8, display: 'block' }}>{erroGeral}</span>}

            <button type="submit" disabled={carregando}>
              {carregando ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="auth-registro">
            Não tem conta?{' '}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); navigate('/cadastro'); }}
            >
              Registre-se agora
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
