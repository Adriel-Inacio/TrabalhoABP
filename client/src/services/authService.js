const API_URL = 'https://jsonplaceholder.typicode.com';

export async function loginUsuario(email, senha) {
  const resposta = await fetch(`${API_URL}/users`);

  if (!resposta.ok) {
    throw new Error('Erro ao conectar com o servidor');
  }

  const usuarios = await resposta.json();

  const usuarioEncontrado = usuarios.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );

  if (usuarioEncontrado) {
    return {
      id: usuarioEncontrado.id,
      nome: usuarioEncontrado.name,
      email: usuarioEncontrado.email,
      telefone: usuarioEncontrado.phone,
      cpf: '***.***.***-89',
      curso: 'Engenharia de Software',
      periodo: '3º Ano',
    };
  }

  return {
    id: 1,
    nome: email.split('@')[0].replace(/[._]/g, ' '),
    email: email,
    telefone: 'Não fornecido',
    cpf: '***.***.***-89',
    curso: 'Engenharia de Software',
    periodo: '3º Ano',
  };
}

export async function cadastrarUsuario(dados) {
  const resposta = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar usuário');
  }

  return await resposta.json();
}
