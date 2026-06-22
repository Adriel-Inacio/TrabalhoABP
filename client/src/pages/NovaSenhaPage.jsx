import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';

export default function NovaSenhaPage() {
  const navigate = useNavigate();

  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erros, setErros] = useState({});
  const [sucesso, setSucesso] = useState(false);

  function validar() {
    const novosErros = {};

    if (!senha.trim()) {
      novosErros.senha = 'A senha é obrigatória.';
    } else if (senha.length < 6) {
      novosErros.senha = 'A senha deve ter pelo menos 6 caracteres.';
    }

    if (!confirmarSenha.trim()) {
      novosErros.confirmarSenha = 'Confirme sua senha.';
    } else if (senha !== confirmarSenha) {
      novosErros.confirmarSenha = 'As senhas não coincidem.';
    }

    return novosErros;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const novosErros = validar();
    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      setSucesso(true);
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
          <h1>Nova Senha</h1>
          <p>Crie uma nova senha para sua conta.</p>

          {sucesso ? (
            <div style={{ marginTop: 24 }}>
              <p style={{ color: '#0f5830', fontWeight: 'bold' }}>
                ✓ Senha alterada com sucesso!
              </p>
              <button
                type="button"
                onClick={() => navigate('/')}
                style={{
                  display: 'block',
                  width: '100%',
                  marginTop: 16,
                  padding: '10px 4px',
                  backgroundColor: '#0f5830',
                  border: 'none',
                  borderRadius: 4,
                  color: '#fff',
                  cursor: 'pointer',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 15,
                }}
              >
                Ir para o login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <InputField
                label="Nova senha"
                id="senha"
                type="password"
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                erro={erros.senha}
              />

              <InputField
                label="Repita a senha"
                id="confirmarSenha"
                type="password"
                placeholder="••••••••"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                erro={erros.confirmarSenha}
              />

              <button type="submit">Salvar</button>

              <p className="auth-registro">
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
                  Voltar ao login
                </a>
              </p>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
