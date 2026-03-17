const prompt = require("prompt-sync")();

let carrinho = {
    cliente: prompt("digite o nome do cliente: "),
    assinatura: prompt("digite o tipo de assinatura (prime/ padrão) : "),
    itens: []
};
let preço1 = parseFloat(prompt("digite o preço do primeiro produto: "));
let preço2 = parseFloat(prompt("digite o preço do segundo produto: "));
let preço3 = parseFloat(prompt("digite o preço do terceiro produto: "));

carrinho.itens.push(preço1);
carrinho.itens.push(preço2);
carrinho.itens.push(preço3);

let total = preço1 + preço2 + preço3;


if (total > 200 || carrinho.assinatura === "prime") {
    carrinho.freteGratis = true 
    console.log("parabens você ganhou frete gratis");
}
else {carrinho.FreteGratis = false;
total = total + 30
console.log("foi adcionado uma taxa de frete") }
console.log (carrinho);