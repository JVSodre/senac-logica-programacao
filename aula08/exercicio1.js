const prompt = require("prompt-sync")()

const nomeprodutro = prompt("Digite o nome do produto: ")
const valortotal = Number(prompt("Digite o valor do produto: "))

for (let i = 1; i <= 10; i = i + 1) {
    console.log(`${i}x ${(valortotal/i).toFixed(2)}`)
}