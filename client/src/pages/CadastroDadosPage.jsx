import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import InputField from '../components/InputField';
import { useUsuario } from '../contexts/UsuarioContext';
import { cadastrarUsuario } from '../services/authService';

export default function CadastroDadosPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useUsuario();

  const cpfRecebido = location.state?.cpf || '';

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [carregando, setCarregando] = useState(false);

  function validar() {
    const novosErros = {};

    if (!nome.trim()) {
      novosErros.nome = 'O nome é obrigatório.';
    }

    if (!email.trim()) {
      novosErros.email = 'O e-mail é obrigatório.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      novosErros.email = 'Informe um e-mail válido.';
    }

    if (!senha.trim()) {
      novosErros.senha = 'A senha é obrigatória.';
    } else if (senha.length < 6) {
      novosErros.senha = 'A senha deve ter pelo menos 6 caracteres.';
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
      await cadastrarUsuario({ nome, telefone, email, cpf: cpfRecebido });

      login({
        id: Date.now(),
        nome,
        email,
        telefone: telefone || 'Não fornecido',
        cpf: cpfRecebido,
        curso: 'Engenharia de Software',
        periodo: '3º Ano',
      });

      navigate('/dashboard');
    } catch (error) {
      setErroGeral('Erro ao cadastrar. Tente novamente.');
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
          <h1>Cadastre-se</h1>
          <p className="passo-texto">Passo 2 de 2</p>

          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="Nome completo"
              id="nome"
              type="text"
              placeholder="João Silva"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              erro={erros.nome}
            />

            <InputField
              label="Telefone (opcional)"
              id="telefone"
              type="tel"
              placeholder="(48) 99999-9999"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              erro={erros.telefone}
            />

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
            />

            {erroGeral && (
              <span className="form-error" style={{ marginTop: 8, display: 'block' }}>
                {erroGeral}
              </span>
            )}

            <button type="submit" disabled={carregando}>
              {carregando ? 'Cadastrando...' : 'Cadastrar'}
            </button>
          </form>

          <p className="auth-registro">
            Já tem conta?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
              Faça login
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
