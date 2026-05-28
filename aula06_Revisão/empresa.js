const prompt = require("prompt-sync") ()

const nomefuncionario = prompt("Digite aqui seu nome: ")
const tempoempresa = Number(prompt("Digite aqui seu ano de entrada na empresa: "))

const anodeempresafinal = 2026-tempoempresa

console.log(`Nome do funcionário: ${nomefuncionario}`)
console.log(`Ano de entrada: ${tempoempresa}`)
console.log(`Esse ano você completa: ${anodeempresafinal} anos na empresa`)

if ((anodeempresafinal%5) === 0) {
    console.log(`Você deve comparecer a festa de bodas da empresa.`)
    } else {
    console.log(`Você não deve comparecer a festa, já que está completando ${anodeempresafinal} anos`)
    }