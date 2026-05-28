const prompt = require("prompt-sync")()

const marca_carro = prompt("Digite a marca do seu carro: ")
const modelo_carro = prompt("Digite o modelo do seu carro: ")
const preco_carro = Number(prompt("Digite o preço do seu carro: "))

console.log(`Marca: ${marca_carro}`)
console.log(`Modelo: ${modelo_carro}`)
console.log(`Preço: ${preco_carro.toFixed(2)}`)

let desconto

if (marca_carro == "Fiat"){
    desconto = preco_carro*(10/100)
    console.log(`Desconto: R$${desconto.toFixed(2)}`)
} else {
    desconto = preco_carro*(20/100)
    console.log(`Desconto: R$${desconto.toFixed(2)}`)
}

console.log(`Preço à Vista: R$${(preco_carro-desconto).toFixed(2)}`)