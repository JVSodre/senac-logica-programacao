const prompt = require("prompt-sync") ()

const lado_a = Number(prompt("Digite o valor do lado A: "))
const lado_b = Number(prompt("Digite o valor do lado B: "))
const lado_c = Number(prompt("Digite o valor do lado C: "))

console.log(`Lado A: ${lado_a}`)
console.log(`Lado B: ${lado_b}`)
console.log(`Lado C: ${lado_c}`)

if (lado_a == lado_b == lado_c) { //Equilátero
    console.log(`Os lados podem formar um triângulo`)
    console.log(`Tipo: Equilátero`)
}

//if ((lado_a||lado_b||lado_c)+(lado_a||lado_b||lado_c) > (lado_a||lado_b||lado_c)) {
//    console.log(`Os lados podem formar um triângulo`)
//    if (lado_a == lado_b == lado_c) {
//        console.log(`Tipo: Equilátero`)
//    } else if ((lado_b || lado_c) === (lado_a)){
//        console.log(`Tipo: Isóceles`)
//   } else if (``){
//
//    }
//}