const prompt = require("prompt-sync")()

const pessoas = Number(prompt("Digite aqui o número de pessoas: "))

const pedagiovalor = Number(prompt("Digite aqui o valor do pedágio: "))

console.log(`Nº de pessoas: ${pessoas.toFixed(0)}`)

console.log(`Valor do pedágio: R$${pedagiovalor.toFixed(2)}`)

console.log(`Nº de carros: ${Math.ceil(pessoas/5)}`)

console.log(`Total do pedágio: R$ ${((pedagiovalor*2)*(Math.ceil(pessoas/5))).toFixed(2)}`)
