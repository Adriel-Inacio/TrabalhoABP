import { useState, useRef, useEffect } from 'react';
import { useUsuario } from '../contexts/UsuarioContext';
import DashboardLayout from '../components/DashboardLayout';

function IconIA() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="2" x2="12" y2="6" />
      <line x1="12" y1="18" x2="12" y2="22" />
      <line x1="2" y1="12" x2="6" y2="12" />
      <line x1="18" y1="12" x2="22" y2="12" />
    </svg>
  );
}

function IconSend() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function IconClip() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="1.5">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  );
}

function IconCopy() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function IconRefresh() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  );
}

function IconThumbDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3z" />
      <path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" />
    </svg>
  );
}

const MENSAGEM_INICIAL = {
  id: 0,
  tipo: 'ia',
  texto: 'Olá! Sou o Tutor IA. Estou aqui para ajudar com suas dúvidas acadêmicas. Como posso te ajudar hoje?',
};

export default function TutorPage() {
  const { usuario } = useUsuario();
  const [mensagens, setMensagens] = useState([MENSAGEM_INICIAL]);
  const [pergunta, setPergunta] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);
  const mensagensEndRef = useRef(null);

  useEffect(() => {
    mensagensEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensagens, carregando]);

  function getIniciais(nome) {
    if (!nome) return 'A';
    const partes = nome.trim().split(' ');
    return partes[0][0].toUpperCase();
  }

  async function enviarPergunta(e) {
    e.preventDefault();
    if (!pergunta.trim() || carregando) return;

    const textoPergunta = pergunta.trim();
    setPergunta('');
    setErro(null);

    const msgUsuario = {
      id: Date.now(),
      tipo: 'usuario',
      texto: textoPergunta,
    };
    setMensagens((prev) => [...prev, msgUsuario]);
    setCarregando(true);

    try {
      const postId = Math.floor(Math.random() * 20) + 1;
      const resposta = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`
      );

      if (!resposta.ok) {
        throw new Error(`Erro na API: ${resposta.status}`);
      }

      const dados = await resposta.json();

      const textoResposta = formatarRespostaIA(textoPergunta, dados.body);

      const msgIA = {
        id: Date.now() + 1,
        tipo: 'ia',
        texto: textoResposta,
      };

      setMensagens((prev) => [...prev, msgIA]);
    } catch (err) {
      setErro('Não foi possível obter resposta do Tutor IA. Verifique sua conexão e tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  function formatarRespostaIA(pergunta, textoBase) {
    const frases = textoBase
      .split('\n')
      .filter((f) => f.trim().length > 0)
      .map((f) => f.trim());

    const resposta = frases.slice(0, 3).join(' ');
    return resposta.charAt(0).toUpperCase() + resposta.slice(1) + '.';
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      enviarPergunta(e);
    }
  }

  return (
    <DashboardLayout>
      <div className="tutor-page">
        <div className="tutor-mensagens">
          {mensagens.map((msg) => (
            <div key={msg.id} className="tutor-mensagem">
              <div
                className={`tutor-avatar ${
                  msg.tipo === 'usuario' ? 'tutor-avatar--usuario' : 'tutor-avatar--ia'
                }`}
              >
                {msg.tipo === 'usuario' ? (
                  getIniciais(usuario?.nome)
                ) : (
                  <IconIA />
                )}
              </div>
              <div className="tutor-mensagem-conteudo">
                <p className="tutor-mensagem-nome">
                  {msg.tipo === 'usuario' ? usuario?.nome || 'Você' : 'Tutor IA'}
                </p>
                <p className="tutor-mensagem-texto">{msg.texto}</p>

                {msg.tipo === 'ia' && (
                  <div className="tutor-acoes">
                    <button className="tutor-acao-btn" title="Copiar">
                      <IconCopy />
                    </button>
                    <button className="tutor-acao-btn" title="Regenerar">
                      <IconRefresh />
                    </button>
                    <button className="tutor-acao-btn" title="Resposta ruim">
                      <IconThumbDown />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {carregando && (
            <div className="tutor-mensagem">
              <div className="tutor-avatar tutor-avatar--ia">
                <IconIA />
              </div>
              <div className="tutor-mensagem-conteudo">
                <p className="tutor-mensagem-nome">Tutor IA</p>
                <div className="tutor-loading">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          {erro && (
            <div className="tutor-mensagem">
              <div className="tutor-avatar tutor-avatar--ia">
                <IconIA />
              </div>
              <div className="tutor-mensagem-conteudo">
                <p className="tutor-mensagem-nome">Tutor IA</p>
                <p className="tutor-erro">{erro}</p>
              </div>
            </div>
          )}

          <div ref={mensagensEndRef} />
        </div>

        <div className="tutor-input-area">
          <div className="tutor-input-inner">
            <form onSubmit={enviarPergunta}>
              <div className="tutor-input-box">
                <button type="button" className="tutor-acao-btn" style={{ color: '#bbb' }}>
                  <IconClip />
                </button>
                <input
                  type="text"
                  placeholder="Pergunte alguma coisa"
                  value={pergunta}
                  onChange={(e) => setPergunta(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={carregando}
                />
                <button
                  type="submit"
                  className="tutor-send-btn"
                  disabled={carregando || !pergunta.trim()}
                >
                  <IconSend />
                </button>
              </div>
            </form>
            <p className="tutor-disclaimer">
              O Tutor pode cometer erros. Considere verificar informações importantes.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
