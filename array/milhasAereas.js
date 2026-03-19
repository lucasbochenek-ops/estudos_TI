const prompt = require("prompt-sync")();
let cliente = {
    nome: "lucas",
    categoria: "gold",
    historico: [ 
        { destino: "curitiba", milhas: 2000 },
        { destino: "florianopolis", milhas: 2000 }
    ]};
let destino = (prompt("digite o destino do terceiro voo: "));
let milhas1 = (prompt("digite a quantidade de milhas acumuladas: "));
cliente.historico.push ({
    destino: destino,
    milhas: milhas1
}); 
let calculo = cliente.historico [0].milhas + cliente.historico [1].milhas + cliente.historico [2].milhas1


if (calculo > 5000) {
    calculo -= 5000;
    cliente.categoria = "platinium"
} else { 
    let faltam = 5000 - calculo;
    console.log ("voce ainda é gold" + faltam + "milhas para o upgrade")
}
console.log(cliente);
