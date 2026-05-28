const prompt = require("prompt-sync")()

const saque = Number(prompt("Valor de saque: "))
const cedulas = Math.floor(saque/10)

if (saque % 10 === 0){
    console.log(`O valor do saque vai sair em ${cedulas} notas de R$10,00`)
} else {
    console.log(`Não é possível pagar R$${saque.toFixed(2)} com notas de R$10,00`)
}