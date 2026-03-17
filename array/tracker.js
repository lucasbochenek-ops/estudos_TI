const prompt = require("prompt-sync")(); 
let atleta = {}
let nome = prompt("digite o nome do atleta: ");
let peso = parseFloat(prompt("digite o peso atua; do atleta: "));
let meta = parseFloat(prompt("digite a meta (Emagrecimento ou Performance) : "));
 
distancias = [10, 20, 30]

 atleta.nome = nome;
atleta.peso = peso;
atleta.meta = meta;
atleta.distancias = distancias

let hoje = parseFloat(prompt("digite a distancia percorrida hoje"));

atleta.distancias.push(hoje);

let media = (
  atleta.distancias[1] + atleta.distancias[2] + atleta.distancias[3]
) / 3;

if (media > 20 && atleta.meta === "emagrecimento")
{ 
    atleta.peso = atleta.peso - 1 
    atleta.selo = "meta atingida"
console.log("meta atingida e peso atualizado");
}
else if (atleta.meta == "performance" && atleta.distancias[3] > atleta.distancias [2] ) {
    atleta.selo = "novo record pessoal" 
}
console.log("ficha atualizada"+  atleta)

