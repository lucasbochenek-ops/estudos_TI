const prompt = require("prompt-sync")();
let filaProjetos = []
nomeEmpresa = {
nomeCliente : prompt("nome do cliente: "),
valor : parseFloat(prompt("valor estimado: "))}

filaProjetos.push (nomeEmpresa)

let pergunta =prompt("o objeto possui prazo de entrega urgente? (sim/nao")

if (filaProjetos [0].valor > 30000 && pergunta == "sim")  {
filaProjetos[0].valor = filaProjetos[0].valor * 1.15 
}
console.log("o valor do orçamento é :" + filaProjetos[0].valor);
