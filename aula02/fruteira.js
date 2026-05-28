// Teste de Fruta e quantidade

const prompt = require("prompt-sync")()

const fruta = prompt("Digite o nome da fruta: ")
const quant = prompt("Digite a quantidade de frutas: ")

console.log(`Você comprou ${quant} unidades de ${fruta}`)

// Dobro de um número

const num = Number(prompt("Número: "))
const dobro = num + num

console.log(`O dobro de ${num} é: ${dobro}`)


// Calcular a nota de um aluno

const notaum = Number(prompt("Digite aqui sua primeiro nota: "))
const notadois = Number(prompt("Digite aqui sua segunda nota: "))

const resultadomedianota = ( notaum + notadois ) / 2

console.log(`Sua média ficou em: ${resultadomedianota}`)

// Taxa Garçom

const valorjantar = Number(prompt("Digite aqui o valor total do consumo do cliente: "))    //Tive problema aqui com colocar número com ,
const valortaxagarcom = valorjantar / 10        // Na correção do prof ele usou * 0.10
const valortotaljantar = valortaxagarcom + valorjantar

console.log(`O Valor total do jantar foi de ${valorjantar} e acompanha a taxa de serviço de ${valortaxagarcom} então o valor total ficou: ${valortotaljantar}`)

// Promoção Veículo

const valorveiculo = Number(prompt("Digite aqui o valor do veículo para calcular a promoção: "))
const veiculodesconto = valorveiculo / 2    // Na correção o prof usou * 0.50
const veiculoparceladometade = veiculodesconto / 12

console.log(`O Valor de entrada do veículo ficará ${veiculodesconto} com mais 12 parcelas de ${veiculoparceladometade}`)

// Calcular nome do aluno e data de anascimento

const nomealuno = prompt("Digite aqui o seu nome: ")
const idadealuno = Number(prompt("Digite aqui a sua idade atual: "))

console.log(`O aluno de nome "${nomealuno}" nasceu no ano de ${2026 - idadealuno}`)

// Vizinhos

const numerodacasa = Number(prompt("Digite aqui o número da casa: "))

console.log(`O Vizinho da frente da casa ${numerodacasa} é o número ${numerodacasa + 1} e o vizinho do outro lado é ${numerodacasa - 1}`)