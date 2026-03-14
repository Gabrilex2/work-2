let entrada = prompt('Pedra, Papel ou Tesoura:').toLowerCase();
let escolha = Math.floor(Math.random() * 3) + 1;
let maquina = "";

if(escolha == 1) maquina = "pedra";
if(escolha == 2) maquina = "papel";
if(escolha == 3) maquina = "tesoura";

console.log('Você: ' + entrada + ' | Máquina: ' + maquina);

if (entrada == maquina) {
    console.log('Empate');
} else if (
    (entrada == 'pedra' && maquina == 'tesoura') ||
    (entrada == 'papel' && maquina == 'pedra') ||
    (entrada == 'tesoura' && maquina == 'papel')
) {
    console.log('Você ganhou');
} else {
    console.log('A máquina ganhou');
}