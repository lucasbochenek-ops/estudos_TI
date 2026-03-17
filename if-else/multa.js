const prompt = require("prompt-sync")();

let dias = parseFloat(prompt("informr o valor original do condominio"));
let diasAtraso = parseFloat(prompt("informe a quantidade de dias em atraso: "));
let feriado = prompt("o vencimento caiu em feriado ou final de semana? (sim/nao): ");


if (diasAtraso > 0 && feriado === "nao") {
    multa = dias * 0.02
     juros = diasAtraso * 1.0
    valorFinal = dias + multa + juros
}
else valorFinal = dias 

console.log("Valor atualizado do boleto: R$ " + valorFinal);