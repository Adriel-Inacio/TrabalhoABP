import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';

export default function RecuperarSenhaPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  function validar() {
    const novosErros = {};
    if (!email.trim()) {
      novosErros.email = 'O e-mail é obrigatório.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      novosErros.email = 'Informe um e-mail válido.';
    }
    return novosErros;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const novosErros = validar();
    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      setEnviado(true);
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
          <h1>Esqueceu a senha?</h1>
          <p>Informe seu e-mail e enviaremos as instruções para redefinir sua senha.</p>

          {enviado ? (
            <div style={{ marginTop: 24 }}>
              <p style={{ color: '#0f5830', fontWeight: 'bold' }}>
                ✓ E-mail enviado com sucesso!
              </p>
              <p>Verifique sua caixa de entrada e siga as instruções.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate('/nova-senha')}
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
                Definir nova senha
              </button>
              <p className="auth-registro">
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
                  Voltar ao login
                </a>
              </p>
            </div>
          ) : (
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

              <button type="submit">Enviar</button>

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
