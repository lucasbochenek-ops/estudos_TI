const prompt = require("prompt-sync")();
let pedido = {
    nome: prompt("digite o seu nome: "),
    valorBase: 30,
    quantidade: parseFloat(prompt("quantos lanches você quer? ")),
    extras: []
}
let extras1 = prompt("digite o nome do primeiro extra: ");
let valorExtras1 = parseFloat(prompt("digite o valor do extra "));
let Extras2 = parseFloat(prompt("digite o nome do segundo extra: "));
let valorExtras2 = parseFloat(prompt("digite o valor do extra: "));

pedido.extras.push(extras1);
pedido.extras.push(Extras2);
pedido.extras.push(valorExtras1);
pedido.extras.push(valorExtras2);

let subtotal = (pedido.valorBase + pedido.extras[2] + pedido.extras[3]) * pedido.quantidade;


if (pedido.extras.length === 4 && pedido.quantidade  >= 2) { 
    let total = subtotal * 0.20;
    console.log("voce ganhou 20% de desconto!")
    console.log(total)
}else{
  console.log("desconto não aplicavel")
}


console.log(pedido);



