const prompt = require("prompt-sync")();

let estacao = {
 id: "sensor-01",
 local: "laboratorio",
 temperaturas: []
};

let temperatura1 = parseFloat(prompt("digite a primeira temperatura R: "));
let temperatura2 = parseFloat(prompt("digite a segunda temperatura R: "));
let temperatura3 = parseFloat(prompt("digite a terceira temperatura R: "));

estacao.temperaturas.push(temperatura1);
estacao.temperaturas.push(temperatura2);
estacao.temperaturas.push(temperatura3);

let media = (temperatura1 + temperatura2 + temperatura3) /3
 
if (media > 35) {
   estacao.alerta + true;
   console.log("PERIGO: média de temperatura extrema " + media + " graus, detectada no " + estacao.local);
}
else {
   estacao.alerta = false;
   console.log("temperatura dentro da normalidade. ");
}
console.log (estacao);