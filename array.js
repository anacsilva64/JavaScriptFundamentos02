let alunos = ["Arthur", "Carlos", "Julia", "Izabela", "João"];
console.log(alunos[0]);

alunos[0] = "Renan"

console.log(alunos[0]);

let frutas = [
    "Maçã",
    "Banana",
    "Uva",
    "Morango",
];

console.log("Quantidade de frutas: " + frutas.length);

for (let i = 0; i < frutas.length; i++){
    console.log(frutas[i]);
}
console.log(frutas);
frutas.push("Kiwi");
console.log(frutas);

frutas.pop();
console.log(frutas);

frutas.unshift("Melancia");
console.log(frutas);