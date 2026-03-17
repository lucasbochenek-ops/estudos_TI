const prompt = require(`prompt-sync`)();
let consumoDeAutomovel = [];
let distancia =  parseFloat(prompt("dstancia percorrida em km : "));
let combustivel = parseFloat(prompt("quantidade de combustivel consumido em litros: " ));
let media = distancia - combustivel;


if (media < 10) {
    console.log("alerta: veiculo consumindo muito combustivel. necessario agendar revisão mecanica.");
} else {
     console.log("consumo dentro do padrão operacional.");
}
