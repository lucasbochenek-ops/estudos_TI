const prompt = require("prompt-sync")();
let projeto = {
    coordenador: "lucas",
    limiteVagas: 3,
    areaEstudo: "tecnologia",
    status: "aberto",
    mentores: [
        { nome: "Andy", areaDeAtuacao: "tecnologia" },
        { nome: "charlotte", areaDeAtuacao: "tecnologia" } 
     ]
    }; 
     let nome = prompt("digite o nome do voluntario: ");
      let area = prompt("digite a área de atuação: ");

      if (
        projeto.mentores.length < projeto.limiteVagas && 
        area === projeto.areaEstudo 
    ) {
        projeto.mentores.push({
            nome: nome,
            areaDeAtuacao: area
        });
    console.log("mentor adicionado com sucesso!");
 } else { 
    projeto.status = "bloqueado para inscrições!";
    console.log("cadastro não permitido.");
 } 