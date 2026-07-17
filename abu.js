const prompt = require('prompt-sync')();
let alunos = [
  { nome: "Sybau", notas: [6, 7, 9] },
  { nome: "Seisseteresenha", notas: [7, 6, 7] },
  { nome: "Aura", notas: [10, 10, 10] }
]

function buscar(nomePesquisado) {
  for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nome.toLowerCase() === nomePesquisado.toLowerCase()) {
      return alunos[i] 
    }
  }
  
  return undefined
}

function calcularMedia(notas) {
  if (notas.length === 0) {
    return 0
  }
  
  let soma = 0
  for (let i = 0; i < notas.length; i++) {
    soma += notas[i]
  }
  return soma / notas.length
}

function veri(notas) {
  let media = calcularMedia(notas)
  
  let mediaFormatada = media.toFixed(1)

  if (media >= 6) {
    console.log(`Média: ${mediaFormatada} - Aprovado!`)
  } else if (media >= 4 && media < 6) {
    console.log(`Média: ${mediaFormatada} - Recuperação`)
  } else if (media < 4) {
    console.log(`Média: ${mediaFormatada} - Reprovado`)
  } else {
    console.log("auuuuu")
  }
}

function cadastro (nome,notas){

nome = prompt("Cadastre o aluno escrevendo o nome: ")
notas = Number(prompt("Fale a nota que o aluno quer cadastrar: "))

if (buscar(nome,notas)){
console.log('o aluno ja foi registrado')
} else {
  alunos.push({nome:nome, notas:notas})
  console.log("cadastrado por sucesso!")
}
} 

function listar(nome){
alunos.forEach(function listar(nome) {
  console.log(nome);
})}

function expulsar(){
  const nome = prompt("nome: ")
  const aluno = buscar(nome)

  if (!aluno) {
   console.log("aluno n encontrado")
    return
  } 
  const indice = alunos.indexOf(alunos)
  alunos.splice(indice, 1)
  console.log("aluno removido")
}
expulsar()