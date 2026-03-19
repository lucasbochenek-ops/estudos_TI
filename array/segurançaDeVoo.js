const prompt = require("prompt-sync")();
let turbina = {
    lado: "motor esquerdo",
    status: "desligado",
    leituras: [50, 60, 30]
};
let temperatura = parseFloat(prompt("digite a temperatura (°C): "));
let pressao = parseFloat(prompt("digite a pressão do oleo (PSI): "));
let combustivel = parseFloat(prompt("digite o nivel de combiistivel (%) "));

turbina.leituras[0] = temperatura;
turbina.leituras[1] = pressao;
turbina.leituras[2] = combustivel;

if ( combustivel > 20 && 
    pressao > 50 && 
    temperatura >= 20 && 
    temperatura <= 90 
) {
turbina.status = "ligado";
}
else {
    turbina.status = "falha critica";
    turbina.bloqueioAtivado = true;
}
console.log(turbina);