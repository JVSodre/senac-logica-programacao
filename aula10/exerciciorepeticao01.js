const prompt = require("prompt-sync")()

const disciplina = []
const conceito = []

let continua

let aprovado = 0
let reprovado = 0

do{
    const x = prompt("Disciplina: ")
    const y = prompt("Conceito: ").toUpperCase()

    if(y == "D" || y == "d"){
            reprovado = reprovado + 1
    }else{
        aprovado = aprovado + 1
    }

    disciplina.push(x)
    conceito.push(y)

    continua = prompt("Continua (S/N): ").toUpperCase()

}while(continua == "S")

console.log()
console.log(`Resumo do Semestre`)
console.log(`-`.repeat(40))

console.log(`Aprovados: ${aprovado} disciplina(s)`)
console.log(`Reprovados: ${reprovado} disciplina(s)`)