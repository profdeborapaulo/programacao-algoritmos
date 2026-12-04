/*
 desenvolva um programa que valide o login de um usuario.
se o usuario digitar no login: admin e na senha 1234, vai mostrar
na tela: "usuario logado com sucesso!", caso contrario, aparecera a mensagem:"acesso negado!".
*/

let login= "admin";
let senha= 1234;

if(login == "admin" && senha == 1234) {
    console.log("usuario logado com sucesso!");
} else {
    console.log("acesso negado!");
}