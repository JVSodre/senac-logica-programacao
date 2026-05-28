const prompt = require("prompt-sync")()

const valormensalidade = Number(prompt("Digite aqui o valor da mensalidade: "))

console.log(`Mensalidade: R$ ${valormensalidade.toFixed(2)} `)

console.log(`Total no Ano: R$ ${(valormensalidade*12).toFixed(2)}`)

console.log(`Pague no Pix: R$ ${((valormensalidade*12)-((valormensalidade*12)/100)*20).toFixed(2)} `)