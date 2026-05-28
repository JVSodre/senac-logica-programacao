const prompt = require("prompt-sync")()

const nome_notaaluno = prompt("Digite aqui o seu nome: ")
const nota_primeiro = Number(prompt("Digite aqui sua nota do primeiro semestre: "))
const nota_segundo = Number(prompt("Digite aqui a sua nota do segundo semestre: "))

console.log(`Aluno: ${nome_notaaluno}`)
console.log(`Nota 1º Tri: ${nota_primeiro.toFixed(2)}`)
console.log(`Nota 1º Tri: ${nota_segundo.toFixed(2)}`)

if (nota_segundo > nota_primeiro) {
    console.log(`${nome_notaaluno}, você melhorou ${nota_segundo-nota_primeiro} pontos!`)
} else {
    console.log(`${nome_notaaluno}, você não se saiu tão bem, sua nota caiu ${(nota_primeiro-nota_segundo).toFixed(2)} pontos!`)
}