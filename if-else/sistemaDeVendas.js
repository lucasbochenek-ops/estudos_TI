const prompt = require ("prompt-sync")();

let valorVenda = parseFloat(prompt("Digite o valor total das vendas do mês: "));
let comissao = 0
if ( valorVenda >= 20000 ) {
 comissao += valorVenda * 0.05
 console.log ("comissao maior:")
} 
else comissao = valorVenda * 0.02

console.log ("Valor da comissão: " + comissao);