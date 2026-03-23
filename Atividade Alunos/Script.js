// Lista de Alunos
let alunos = [
    {
        nome: "Alvin",
        idade: 20,
        curso: "Publicidade e Propaganda",
        nota: 6.5
    },

    {
        nome: "Simon",
        idade: 21,
        curso: "Engenharia de Software",
        nota: 9
    },

    {
        nome: "Theodore",
        idade: 19,
        curso: "Cinema e Audiovisual",
        nota: 8
    }
];

// Informações dos Alunos

for (let i = 0; i < alunos.length; i++) {
    alert("Nome: " + alunos[i].nome + "\nIdade: " + alunos[i].idade + "\nCurso: " + alunos[i].curso + "\nNota: " + alunos[i].nota);
}
 
for (let i = 0; i < alunos.length; i++) {
  if (alunos[i].nota >= 7) {
    console.log(alunos[i].nome + " está aprovado(a)!");
  } else {
    console.log(alunos[i].nome + " está reprovado(a)!");
    }
}