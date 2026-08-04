/*
    SE
        faça isso
    SENÃO
        faça aquilo
*/

let idade = 18;

 console.log("Não pode dirigir");
if (idade >= 18){
    console.log("Pode dirigir");
} else {

}
   

//Pode votar
//Não pode votar


if (idade < 16){
    console.log("Não pode votar");
} else if (idade < 18){
    console.log("Pode votar mas não é obrigatório");
} else if (idade < 70){
    console.log("O voto é obrigatório");
} else {
    console.log("Pode votar, mas nao é obrigatório");
}

//0 a 12 anos é criança 
//13 ate 17 adolescente
//18 até 59 adulto
//60 ou mais idoso

if (idade > 0 && idade < 12){
    console.log("É uma criança");
} else if (idade >= 13 && idade < 18){
    console.log("É um adolescente");
} else if (idade >= 18 && idade < 60){
    console.log("É um adulto");
} else if (idade >= 60){
    console.log("É um idoso");
}

// || OR 
idade = 10;
let acompanhante = true;

if(idade >= 18 || acompanhante){
    console.log("Pode entrar");
}else{
    console.log("Não pode entrar");
}

let nome = "Maria";

if(nome == "Maria" || nome == "Ana"){
    console.log("Pode entrar na festa");
}else{
    console.log("Entrada não permitida");
}

let temNamorada = false;
let temEsposa = false;

if(temNamorada || temEsposa)
{
    console.log("Você está em um relacionamento");
}else
    {
    console.log("Você está solteiro");
}

let dia = 1;

switch(dia){
    case 1:
        console.log("Domingo");
        break;
    case 2:
        console.log("Segunda");
        break;
    case 3:
        console.log("Terça");
        break;
    case 4:
        console.log("Quarta");
        break;
    case 5:
        console.log("Quinta");
        break;
    default:
        console.log("Inválido");
}

