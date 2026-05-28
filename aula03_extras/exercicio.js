const prompt = require("prompt-sync")()


// Desconto Farmácia 

const produto = prompt("Digite o nome do produto: ")
const valorproduto = Number(prompt("Digite aqui o valor do produto: "))
const quantproduto = Number(prompt("Digite a quantidade de produtos: "))

const precofinal = Math.floor(valorproduto) * quantproduto

console.log(`Você está comprando ${produto} em ${quantproduto} unidades por R$${precofinal.toFixed(2)}`)

// Duração de Filme

const filme = prompt("Digite o filme que você vai assistir: ")
const duracaofilme = Number(prompt("Digite a duração do mesmo em minutos: "))

const horas = Math.floor(duracaofilme/60)
const minutos = duracaofilme%60

console.log(`Você está assistindo o filme chamado "${filme}" e tem duração de ${horas} hora(s) e ${minutos.toFixed(0)} minuto(s)`)

// Valor Garagem

//const entrada = prompt("Digite aqui o horário de entrada no estacionamento: ")
//const saida = prompt("Digite aqui o horário de saida do estacionamento: ")

//console.log(`Você deve cobrar ${horas} hora(s) no valor de ${valorgaragem}`)

// Ingresso Cinema

const valoring = prompt("Digite o valor do ingresso: ")
const adultos = prompt("Digite a quantidade de adultos: ")
const crian = prompt("Digite a quantidade de crianças: ")

console.log(`O valor do ingresso adulto é de R$${valoring} e totalizando ${adultos} adultos e ${crian} crianças, o valor total vai ser de R$${(valoring*adultos)+((valoring/2)*crian).toFixed(2)}`)

// Ciclista Distancia

const distanciaciclista = prompt("Digite aqui a distancia percorrida em metros: ")

console.log(`Você andou por ${(Math.floor(distanciaciclista/1000)).toFixed(0)} km e ${(distanciaciclista%1000).toFixed(0)} m`)

// Duracao Viagem

const destinoviagem = prompt("Digite a cidade destino: ")
const diasviagem = prompt("Digite quantos dias é até o seu destino: ")
const horasviagem = prompt("Digite quantas horas é até o seu destino: ")

console.log(`Sua viagem para ${destinoviagem} tem duração de ${(diasviagem*24)+horasviagem} horas`)

