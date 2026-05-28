const prompt = require("prompt-sync")()

const nome_aluno = prompt("Digite aqui seu nome: ")
const ano_nascimento = Number(prompt("Digite aqui o seu ano de nascimento: "))

//const mes_aniver = Number(prompt("Digite aqui o número referente ao mês do seu aniversário: "))
//if (mes_aniver > 4){
//    const idade = 2026 - ano_nascimento
// } else {
//    const idade = 2025 - ano_nascimento
// }

const idade = 2026 - ano_nascimento

console.log(`Nome do Aluno(a): ${nome_aluno}`)
console.log(`Ano de Nascimento: ${ano_nascimento}`)
console.log(`Idade: ${idade}`)

if (idade >= 18){
    console.log(`${nome_aluno}, Parabéns! Você é maior de idade.`)
} else {
    console.log(`Eita ${nome_aluno}, Você é menor de idade.`)
}