const prompt = require("prompt-sync") ()

const numero_digitado = Number(prompt("Digite aqui o seu número: "))

console.log(`Número: ${numero_digitado}`)

if ((Math.sqrt(numero_digitado)%2) === 0) { //pesquisar melhor esse % e suas operações
    console.log(`${numero_digitado} possui Raíz Quadrada, que é ${Math.sqrt(numero_digitado)}`)
} else {
    console.log(`${numero_digitado} não possui Raíz Quadrada`)
}