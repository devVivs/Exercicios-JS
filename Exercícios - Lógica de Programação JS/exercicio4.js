console.log('Seja muito bem vindo!')

let nome = prompt('Qual o seu nome?');
console.log(`Olá, ${nome}!`);

let nominho = prompt('Qual seu nome?');
alert(`Olá, ${nominho}!`);

let linguagem = prompt('Qual a linguagem de programação que você mais gosta?');
console.log(linguagem);

let valor1 = 87;
let valor2 = 15;

let resultado = valor1 + valor2;
console.log(`A soma de ${valor1} e ${valor2} é igual a ${resultado}`);

let produto = valor1 - valor2;
console.log(`A subtração de ${valor1} e ${valor2} é igual a ${produto}`);

let age = prompt('Digite sua idade');

if ( age >=18 ) {
    alert('Já pode ser preso!');
} else {
    alert('Seus dias estão chegando');
}

let numero = prompt('Digite um número');
if (numero >=1){
    alert('Esse número é positivo!');
}else if (numero <0){
    alert('Esse número é negativo!');
} else{
    alert('Esse número é igual a zero');
}

let mais = 1;
while( mais <= 10){
    console.log(mais);
    mais++;
}

let nota = 9;
if (nota >= 7){
    alert('Aprovado!');
} else{
    alert('Reprovado :p');
}

let aleatorio = parseInt (Math.random() * 10 + 1);
console.log(aleatorio);

let random = parseInt (Math.random() * 1000 + 1);
console.log(random);

