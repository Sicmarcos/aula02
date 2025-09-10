const usuario = 'Bruce Wayne';
const depositos = [100, 200, 200, 400];
const saques = [200, 200, 100];


let totalDepositos = 0;
for (let i = 0; i < depositos.length; i++) {
  totalDepositos += depositos[i];
}


let totalSaques = 0;
for (let i = 0; i < saques.length; i++) {
  totalSaques += saques[i];
}


let contaCorrente = totalDepositos - totalSaques;

console.log(`Usuário ${usuario} tem R$ ${contaCorrente} na sua conta`);