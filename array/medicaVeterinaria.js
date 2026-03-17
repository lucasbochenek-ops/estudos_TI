 const prompt = require("prompt-sync")();
 let paciente = {}
 let nomePet= (prompt(" nomePet : "));
 let raça = (prompt(" raça do pet "));
 let idade = parseFloat(prompt(" idadeDoPet : "));

paciente.nome = nomePet
paciente.raça = raça
paciente.idade = idade

    if (paciente.idade >= 8 ) {
        console.log ("O paciente" + nome + "é senior e precisa e precisa de exames de rotina.");
    }  
      else
    { 
        console.log (" o pacientena faixa de idade regular");
    };