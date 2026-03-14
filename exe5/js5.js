let termos = parseInt(prompt("Digite a quantidade de termos:"));
let atual = 0;
let total = 0;
let lista = "";

for (let i = 1; i <= termos; i++) {
    atual = (atual * 10) + 1;
    total += atual;
    
    lista += (i == termos) ? atual : atual + " + ";
}

console.log(lista);
console.log("A soma é: " + total);