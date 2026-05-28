const prompt = require("prompt-sync")()

const palavra = prompt("Palavra: ")
const num = Number(prompt("Número: "))

if(num > 0){
    for(let i=1; i <= num; i++){
        if (i<num){
            console.log(` ${palavra} *`)
        } else {
            console.log(` ${palavra}`)
        }
    }
} else {
    console.log(`O número informado foi igual ou menor que zero!`)
}
