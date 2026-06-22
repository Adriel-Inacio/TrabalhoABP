const API_URL = 'https://jsonplaceholder.typicode.com';

export async function buscarRespostaTutor(pergunta) {
  const resposta = await fetch(`${API_URL}/posts/${Math.floor(Math.random() * 10) + 1}`);

  if (!resposta.ok) {
    throw new Error('Erro ao buscar resposta do tutor');
  }

  const dados = await resposta.json();

  return {
    id: dados.id,
    pergunta: pergunta,
    resposta: formatarResposta(pergunta, dados.body),
  };
}

function formatarResposta(pergunta, textoBase) {
  const respostas = {
    default: textoBase
      .replace(/\n/g, ' ')
      .split('.')
      .slice(0, 3)
      .join('. ') + '.',
  };

  return respostas.default;
}
