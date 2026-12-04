//Usando condicional encadeada, resolva com JavaScript e Fluxograma.
 
//Criar um programa que classifica a nota de um aluno em conceitos (MB, B, R, I, NA).
//Se a  nota for maior ou igual a 90:  menção "MB"
//Se a nota for maior ou igual a 80: menção "B"; 
//Se a nota for maior ou igual a  70): menção "R";
//Se a nota for maior ou  igual a 60: menção "I"
//Senão atender aos critérios anteriores, menção: "NA"

let media= 90;
if (media >= 90) {
    console.log(" aluno com menção MB tem a media " , media);
} else if (media >= 80) {
    console.log(" aluno com menção B tem a media " , media);
} else if (media >= 70) {
    console.log(" aluno com menção R tem a media " , media);
} else if (media >= 60) {
    console.log(" aluno com menção I tem a media " , media);
} else {
    console.log(" aluno com menção NA tem a media " , media);
}