const prompt = require("prompt-sync")();
let quantidadeAtual = parseFloat(prompt("quantidadeAtual : "));
let quantidadeMinima = parseFloat(prompt("quantidade minima : "));
let calculo = (quantidadeAtual - quantidadeMinima)

if (quantidadeAtual < quantidadeMinima) {
    console.log("alerta:estoque baixo! É necessario solicitar a compra de [quantidade] unidades");
}
else{ console.log("estoque regularizado")