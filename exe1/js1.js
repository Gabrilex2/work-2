let alvo = Math.floor(Math.random() * 20) + 1;
let palpite = 0;

while (palpite !== alvo) {
    palpite = parseInt(prompt("Tente adivinhar o número de 1 a 20:"));
    
    if (palpite > alvo) {
        alert("O número secreto é menor!");
    } else if (palpite < alvo) {
        alert("O número secreto é maior!");
    }
}

console.log("Acertou! O número era " + alvo);