const prompt = require("prompt-sync") ()

const nome_peso = prompt("Digite aqui seu nome: ")
const sexo_peso = prompt("Digite aqui o seu sexo (M ou F): ")
const altura_peso = Number(prompt("Digite aqui a sua altura: "))
let peso_ideal

console.log(`Nome: ${nome_peso}`)
console.log(`Sexo (M/F): ${sexo_peso}`)
console.log(`Altura: ${altura_peso.toFixed(2)}`)

if (sexo_peso === ("M"||"m")){
    peso_ideal = (72.7*altura_peso)-58;
    console.log(`Peso Ideal: ${peso_ideal.toFixed(2)}kg`)
} else if (sexo_peso === ("F"||"f")) {
    peso_ideal = (62.1*altura_peso)-44.7
    console.log(`Peso Ideal: ${peso_ideal.toFixed(2)}kg`)
}