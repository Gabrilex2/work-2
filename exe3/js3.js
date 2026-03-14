let num = parseInt(prompt("Deseja ver a tabuada de qual número?"));

for (let i = 1; i <= 10; i++) {
    let resultado = num * i;
    console.log(num + " x " + i + " = " + resultado);
}