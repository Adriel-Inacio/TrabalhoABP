import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';

export default function CadastroPage() {
  const navigate = useNavigate();

  const [cpf, setCpf] = useState('');
  const [erros, setErros] = useState({});

  function validar() {
    const novosErros = {};
    if (!cpf.trim()) {
      novosErros.cpf = 'O CPF é obrigatório.';
    } else if (cpf.replace(/\D/g, '').length < 11) {
      novosErros.cpf = 'Informe um CPF válido (11 dígitos).';
    }
    return novosErros;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const novosErros = validar();
    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      navigate('/cadastro/dados', { state: { cpf } });
    }
  }

  function formatarCpf(valor) {
    const numeros = valor.replace(/\D/g, '').slice(0, 11);
    return numeros
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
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
          <p className="passo-texto">Passo 1 de 2</p>

          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="CPF"
              id="cpf"
              type="text"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(formatarCpf(e.target.value))}
              erro={erros.cpf}
            />

            <button type="submit">Prosseguir</button>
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
