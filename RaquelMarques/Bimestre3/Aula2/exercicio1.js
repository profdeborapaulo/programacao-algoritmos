// Utilizando a estrutura de dados Suitcase, desenvolva:
//- Um programa para uma central de atendimento, cuja as opções são:
   
//1-suporte técnico
//2-Financeiro
//3-Vendas
//4-falar com a atendente
//5-Sair
  
//Usar o Javascript e o Fluxograma para concluir.

const prompt = require('prompt-sync')();

let escolha1 = Number (prompt("Para falar com o suporte técnico, digite a tecla 1. Para falar com o setor financeiro, digite a tecla 2. Para falar com o setor de vendas, digite a tecla 3. Para falar com a atendente, digite a tecla 4. Para sair, digite a tecla 5: "));

switch (escolha1) {
    case 1:
        console.log("Você escolheu falar com o suporte técnico.")
        break;

    case 2:
        console.log("Você escolheu falar com o setor financeiro.")
        break;

    case 3:
        console.log("Você escolheu falar com o setor de vendas.")
        break

    case 4:
        console.log("Você escolheu falar com a atendente.")
        break;

    case 5:
        console.log("Você escolheu sair.")
        break;

    default:
        console.log("Opção inválida. Por favor, digite uma opção válida.");
}