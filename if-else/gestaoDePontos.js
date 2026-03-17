const prompt = require(`prompt-sync`)();
let ganhosExtra = parseFloat(prompt("informe valor ganho ganho por hora de trabalho :  "));
let valorHora = parseFloat (prompt("digite quantidade a quantidade das horas extras no mes : "));

let calculo = (ganhosExtra + valorHora * 1.5)
let totalhorasextra = (calculo * valorHora)
console.log ("o valor a receber este mes é: +" + totalhorasextra)