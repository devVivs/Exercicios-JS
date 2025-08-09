let diaSemana = prompt('Que dia é hoje?');
if (diaSemana == 'Sábado' || diaSemana == 'Domingo'){
    alert('Bom final de semana!');
} else{
    alert('Boa Semana!');
}

let numero = prompt('Digite um número');
if (numero >=0){
    alert('Esse número é positivo!');
}else{
    alert('Esse número é negativo!');
}

let nome = prompt('Como você se chama?');
//alert(`Boas Vindas ${nome}!`);
alert('Boas Vindas ' +nome + '!')

 let pontuacao = 139;
if (pontuacao >= 100) {
    alert('Parabéns, você venceu!');
} else {
    alert('Tente novamente para ganhar.');
}

let saldoConta = 8000; 
alert(`Seu saldo é de R$${saldoConta}.`);