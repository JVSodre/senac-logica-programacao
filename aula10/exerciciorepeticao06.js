const prompt = require("prompt-sync")()

const numeros = []

for(i=1;i<=5;i++){
    const x = Number(prompt(`Digite aqui o ${i}º Número: `))
    numeros.push(x)
}

console.log(`Números informados: ${numeros[0]}, ${numeros[1]}, ${numeros[2]}, ${numeros[3]}, ${numeros[4]}`) 

if (((numeros[0]) < (numeros[1])) && ((numeros[1]) < (numeros[2])) && ((numeros[2]) < (numeros[3])) && ((numeros[3]) < (numeros[4]))){
    console.log(`Os números estão em ordem crescente!`)
} else {
    console.log(`Os números não estão em ordem crescente`)
}