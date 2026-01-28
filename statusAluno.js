const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite um número de 1 a 4: ", (numero) => {
  switch (parseInt(numero)) {
    case 1:
      console.log("Cursando");
      break;
    case 2:
      console.log("Aprovado");
      break;
    case 3:
      console.log("Reprovado");
      break;
    case 4:
      console.log("Trancado");
      break;
    default:
      console.log("Status inválido");
  }

  rl.close();
});
