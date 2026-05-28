const prompt = require("prompt-sync")()

let continua = "s"
let compras = []
let produto 

while ( continua == "s" ){
    produto = prompt("Nome do produto: ")
    compras.push(produto)
    continua = prompt("Deseja continuar a acrecentar itens? (s) ou (n) ")
}

console.log(`Lista de compras completa: `)
for( let i = 0; i < compras.length; i++){
    console.log(compras[i])
}
