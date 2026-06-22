export const disciplinas = [
  {
    id: 1,
    nome: 'Front-end',
    professor: 'Prof. Marco Silva',
    status: 'Em Curso',
    progresso: 75,
    descricao: 'Aula 2: Conceitos do desenvolvimento Front-end e GIT + Github.',
  },
  {
    id: 2,
    nome: 'UX Design',
    professor: 'Dra. Ana Lúcia',
    status: 'Próximo Semestre',
    progresso: 0,
    descricao: 'Aula 3: Usabilidade.',
  },
  {
    id: 3,
    nome: 'Banco de Dados',
    professor: 'Prof. Carlos Mendes',
    status: 'Em Curso',
    progresso: 55,
    descricao: 'Aula 5: Modelagem relacional e SQL básico.',
  },
  {
    id: 4,
    nome: 'Algoritmos',
    professor: 'Prof. Fernanda Lima',
    status: 'Concluído',
    progresso: 100,
    descricao: 'Aula 10: Estruturas de dados avançadas.',
  },
];

export async function buscarDisciplinas() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(disciplinas), 500);
  });
}
