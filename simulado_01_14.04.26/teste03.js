const prompt = require("prompt-sync")()

const nomealuno = prompt("Digite aqui o seu nome: ")

const totalalunos = Number(prompt("Digite aqui o total de alunos na turma: "))

const mensagensrecebidas = Number(prompt("Digite aqui o total de mensagens de parabéns recebidas: "))

console.log(`Aluno: ${nomealuno}`)

console.log(`Nº alunos na turma: ${totalalunos}`)

console.log(`Nº de mensagens: ${mensagensrecebidas}`)

if(mensagensrecebidas >= (totalalunos/2)){
    console.log(`Parabéns ${nomealuno}! Você é bem popular`)
} else {
    console.log(`Vish ${nomealuno}, você não é nada popular`)
}