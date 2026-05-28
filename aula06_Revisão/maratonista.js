const prompt = require("prompt-sync") ()

const pesoinicial = Number(prompt("Digite aqui o peso ANTES da maratona: "))
const pesofinal = Number(prompt("Digite aqui o peso DEPOIS da maratona: "))

const pesoperdido = pesoinicial - pesofinal

//console.log(`${pesoperdido.toFixed(2)}`)

//console.log(`${(pesoperdido%1)*10}`)

if (pesoperdido > 0) {
    console.log(`Você perdeu ${Math.floor(pesoperdido)} Kg e ${(pesoperdido%1)*1000} gramas.`)
} else {
    console.log(`Você não perdeu peso.`)
}