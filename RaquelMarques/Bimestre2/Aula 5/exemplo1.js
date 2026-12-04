/*
atraves do encadeamento de if, desenolva um programa para avaliar
pela media de um aluno se ele esta aprovado, reprovado ou de recuperação.
Regras:
media menor ou igual a 5: reprovado
media maior que 5 e menor do que 6: recuperação
media maior ou igual a 6: aprovado
*/


let media= 5;

if (media <= 5) {
    console.log(" aluno reprovado com a media " , media);
} else if (media > 5 && media < 6) {
    console.log(" aluno de recuperação com a media " , media);
} else {
    console.log(" aluno aprovado com a media " , media);
}
