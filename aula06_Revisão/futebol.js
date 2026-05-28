const prompt = require("prompt-sync") ()

const primeirotime = prompt("Digite o nome do primeiro time: ")
const golprimeirotime = Number(prompt("Digite aqui a quantidade de gols do mesmo: "))

const segundotime = prompt("Digite o nome do segundo time: ")
const golsegundotime = Number(prompt("Digite aqui a quantidade de gols do mesmo:"))

console.log(`Primeiro time: ${primeirotime}`)
console.log(`Gols: ${golprimeirotime}`)

console.log(`Segundo time: ${segundotime}`)
console.log(`Gols: ${golsegundotime}`)

if (golprimeirotime > golsegundotime) {
    console.log(`O vencedor foi o ${primeirotime}`)
    console.log(`A partida teve ${golprimeirotime + golsegundotime} gols`)
} else {
    console.log(`O vencedor foi o ${segundotime}`)
    console.log(`A partida teve ${golprimeirotime + golsegundotime} gols`)
}