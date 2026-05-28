const prompt = require("prompt-sync")()

const nome_produto = prompt("Digite o nome do seu produto: ")
const valor_produto = Number(prompt("Digite o valor do seu produto: "))

valor_produto = valor_produto.toFixed(2)

console.log(`Produto: ${nome_produto}`)
console.log(`Preço: R$ ${valor_produto}`)

if (valor_produto >= 100){
    console.log(`${nome_produto}, pode ser pago em 3x de R$${(valor_produto / 3).toFixed(2)}`)
} else {
    console.log(`${nome_produto}, só pode ser pago à vista.`)
}