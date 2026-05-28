const prompt = require("prompt-sync")()

const noticias = []

for (let i = 1; i <= 10; i++) {
    const x = prompt(`Digite aqui a ${i}º noticia: `)
    noticias.push(x)
}

const quantnoticias = Number(prompt("Quantidade de noticias a exibir: "))

console.log()
console.log(`Últimas noticias`)
console.log(`-`.repeat(40))

for(i = quantnoticias; i > 0 ; i--){
    console.log(i)
    console.log(noticias[noticias.length-i])
}


//console.log("----") 
//
//for (let i = 9; i > 9-quantnoticias; i--) { 
//    console.log(i)
//    console.log(noticias[i]) 
//}