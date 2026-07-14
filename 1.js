let aluno= [
  {nome: "sybau", notas: [6, 7, 9] },
  {nome: "seisseteresenha", notas: [7,6,7]},
  {nome: "aura", notas: [10,10,10]}
]


 


function calcularMedia(aluno) {

    if (!aluno.notas || aluno.notas.length === 0) {
      return 0;
    }
  
    let soma = 0;

    for (let i = 0; i < aluno.notas.length; i++) {
      soma += aluno.notas[i];
    }
    return soma / aluno.notas.length;
} 

calcularMedia(aluno[0].notas)

function veri(notas) {
  if (calcularMedia(notas) >= 6) {
    console.log(calcularMedia(aluno.notas) && " aprovado")
  } else if (calcularMedia(aluno.notas)<6 && calcularMedia>4){
    console.log(calcularMedia(aluno.notas) && ' recuperação')
  } else if (calcularMedia(aluno.notas)<4){
    console.log(calcularMedia(aluno.notas) && ' reprovado')
  } else {
    console.log("auuuuu")
  }
} 
console.log(veri(calcularMedia(aluno[0].notas)))