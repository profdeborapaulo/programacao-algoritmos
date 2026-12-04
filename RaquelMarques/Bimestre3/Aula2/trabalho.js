const prompt = require("prompt-sync")();

let total = 0;
let codigo;
let quantidade;
let preco;
let nomeProduto;
let subtotal;

let nomeproduto1;
let quantidade1;
let subtotal1;

let nomeproduto2;
let quantidade2;
let subtotal2;

let nomeproduto3;
let quantidade3;
let subtotal3;

console.log("          BIGFOME          ");
console.log("        CARDÁPIO           ");
console.log("");
console.log("1 - Hambúrguer        R$ 26,99");
console.log("2 - Cheeseburger      R$ 35,99");
console.log("3 - Cachorro-quente   R$ 18,50");
console.log("4 - Sanduíche natural R$ 38,99");
console.log("5 - Refrigerante      R$  9,50");
console.log("6 - Suco Natural      R$ 15,45");
console.log("7 - Sobremesa         R$ 25,00");
console.log("8 - Finalizar pedido");
console.log("");


// PRIMEIRO PRODUTO

codigo = Number(prompt("Digite o código do produto: "));

if (codigo != 8) {

    switch (codigo) {
        case 1:
            nomeProduto = "Hambúrguer";
            preco = 26.99;
            break;

        case 2:
            nomeProduto = "Cheeseburger";
            preco = 35.99;
            break;

        case 3:
            nomeProduto = "Cachorro-quente";
            preco = 18.50;
            break;

        case 4:
            nomeProduto = "Sanduíche natural";
            preco = 38.99;
            break;

        case 5:
            nomeProduto = "Refrigerante";
            preco = 9.50;
            break;

        case 6:
            nomeProduto = "Suco Natural";
            preco = 15.45;
            break;

        case 7:
            nomeProduto = "Sobremesa";
            preco = 25.00;
            break;

       
     }

    if (codigo >= 1 && codigo <= 7) {

        quantidade = Number(prompt("Digite a quantidade: "));

        subtotal = preco * quantidade;
        total = total + subtotal;

        nomeproduto1 = nomeProduto;
        quantidade1 = quantidade;
        subtotal1 = subtotal;

        console.log("");
        console.log("Produto:", nomeProduto);
        console.log("Quantidade:", quantidade);
        console.log("Subtotal: R$", subtotal);
    }
}


// SEGUNDO PRODUTO

if (codigo != 8) {

    let continuar = prompt(
        "Deseja escolher outro produto? (S para sim / 8 para finalizar): "
    );

    if (continuar == "S" || continuar == "s") {


        codigo = Number(prompt("Digite o código do produto: "));

        if (codigo != 8) {

            switch (codigo) {
                case 1:
                    nomeProduto = "Hambúrguer";
                    preco = 26.99;
                    break;

                case 2:
                    nomeProduto = "Cheeseburger";
                    preco = 35.99;
                    break;

                case 3:
                    nomeProduto = "Cachorro-quente";
                    preco = 18.50;
                    break;

                case 4:
                    nomeProduto = "Sanduíche natural";
                    preco = 38.99;
                    break;

                case 5:
                    nomeProduto = "Refrigerante";
                    preco = 9.50;
                    break;

                case 6:
                    nomeProduto = "Suco Natural";
                    preco = 15.45;
                    break;

                case 7:
                    nomeProduto = "Sobremesa";
                    preco = 25.00;
                    break;

                
            }

            if (codigo >= 1 && codigo <= 7) {

                quantidade = Number(prompt("Digite a quantidade: "));

                subtotal = preco * quantidade;
                total = total + subtotal;

                nomeproduto2 = nomeProduto;
                quantidade2 = quantidade;
                subtotal2 = subtotal;

                console.log("");
                console.log("Produto:", nomeProduto);
                console.log("Quantidade:", quantidade);
                console.log("Subtotal: R$", subtotal);
            }
        }
    }
}


// TERCEIRO PRODUTO

if (codigo != 8) {

    let continuar = prompt(
        "Deseja escolher mais um produto? (S para sim / 8 para finalizar): "
    );

    if (continuar == "S" || continuar == "s") {

        codigo = Number(prompt("Digite o código do produto: "));

        if (codigo != 8) {

            switch (codigo) {
                case 1:
                    nomeProduto = "Hambúrguer";
                    preco = 26.99;
                    break;

                case 2:
                    nomeProduto = "Cheeseburger";
                    preco = 35.99;
                    break;

                case 3:
                    nomeProduto = "Cachorro-quente";
                    preco = 18.50;
                    break;

                case 4:
                    nomeProduto = "Sanduíche natural";
                    preco = 38.99;
                    break;

                case 5:
                    nomeProduto = "Refrigerante";
                    preco = 9.50;
                    break;

                case 6:
                    nomeProduto = "Suco Natural";
                    preco = 15.45;
                    break;

                case 7:
                    nomeProduto = "Sobremesa";
                    preco = 25.00;
                    break;

            }
            if (codigo >= 1 && codigo <= 7) {

                quantidade = Number(prompt("Digite a quantidade: "));

                subtotal = preco * quantidade;
                total = total + subtotal;

                nomeproduto3 = nomeProduto;
                quantidade3 = quantidade;
                subtotal3 = subtotal;

                console.log("");
                console.log("Produto:", nomeProduto);
                console.log("Quantidade:", quantidade);
                console.log("Subtotal: R$", subtotal);
            }
        }
    }
}


// RESUMO DO PEDIDO

console.log("");
console.log("PEDIDO FINALIZADO");
console.log("produto 1:", nomeproduto1, "quantidade:", quantidade1, "subtotal: R$", subtotal1);
console.log("produto 2:", nomeproduto2, "quantidade:", quantidade2, "subtotal: R$", subtotal2);
console.log("produto 3:", nomeproduto3, "quantidade:", quantidade3, "subtotal: R$", subtotal3);
console.log("VALOR TOTAL: R$", total);
console.log("Obrigado por comprar na BIGFOME! Volte sempre!");