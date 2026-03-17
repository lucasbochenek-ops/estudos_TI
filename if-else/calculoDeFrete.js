const prompt = require("prompt-sync")();
let frete = 20.00 * 1.50 
let distancia = parseFloat(prompt("informe quantos km: "));
let entrega = (prompt("a entrega é considerada de risco ou urgente? (sim/nao) : ")); 
 
if (distancia>100 || entrega == "sim" ) {
    frete += 15}
console.log ("o valor do frete é: + " + frete);