let texto = inicio();

function inicio(){
    console.log('Olá, mundo!');
}

let name = nome(prompt('Digite seu nome'));

function nome(name){
    console.log(`Olá, ${name}`);
}

let numero = parseInt(prompt('Digite um número'));

let calculo = dobroNumero (numero * 2);

function dobroNumero(calculo){
    console.log(`O dobro de ${numero} é ${calculo}`);
}

let numero1 = parseFloat(prompt('Digite um número'));
let numero2 = parseFloat(prompt('Digite mais um número'));
let numero3 = parseFloat(prompt('Digite mais um número'));

let media = mediaFinal ((numero1 + numero2 + numero3) / 3);

function mediaFinal(media){
    console.log(`A média dos números ${numero1}, ${numero2} e ${numero3} é igual a ${media}`);
}

let parametro1 = parseInt(prompt('Digite qualquer número'));
let parametro2 = parseInt(prompt('Escolha mais um número'));

let comparacao; 
if(parametro1 > parametro2){
    comparacao = compararMaior(parametro1);
} else{
    comparacao = compararMaior(parametro2);
}

function compararMaior(comparacao){
    console.log(`O número ${comparacao} é maior`);
}

let num = parseInt(prompt('Qualquer número'));

let multplicacao =  multResultado(num * num);

function multResultado(multplicacao){
    console.log(`A multiplicação de ${num} por ele mesmo é: ${multplicacao}`);
}