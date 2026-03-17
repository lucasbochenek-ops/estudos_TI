const prompt = require(`prompt-sync`) ();
let salario = parseFloat(prompt("salario líquido : "));
let parcela = parseFloat(prompt("valor da parcela : "));
let restricao = prompt("o cliente possui restrição no nome? (sim/não) : ")
let limite = salario * 0.30; 

if (parcela <= limite && restricao === "não") {
    console.log("emprestimo aprovado."); }
    else { console.log ("emprestimo negado."); }