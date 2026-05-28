const prompt = require("prompt-sync")();

// Cliente e QuantItens para Cadastro Básico

const nomecliente = prompt("Digite aqui o nome do cliente: ")
const quantitenscadastro = Number(prompt("Qual a quantidade de itens que deseja cadastrar? "))

// Arrays

const nomeitem = []
const valorunitarioitem = []
const quantidadeitem = []
const categoriaitemregular = []
const categoriaitem = [0, 0, 0, 0, 0]
const totalbrutoitem = []
const descontoporitem = []
const subtotalitem =[]

// Mais caro e mais barato

let maiscaro = 
let maisbarato = 

// Valores Finais

let totaldeitens = 0
let totalbrutocompratotal = 0

for (i=1;i<=quantitenscadastro;i++){

    //Cadastro dos itens

    console.log(`Cadastre aqui o ${i}º Item`)
    console.log()
    let x = (prompt(`Nome do ${i}º item: `))
    let z = (Number(prompt(`Valor unitário de "${x}": `)))
    let y = (Number(prompt(`Quantidade de "${x}" comprados: `)))
    console.log("Categorias: 1-Alimentos; 2-Bebidas; 3-Limpeza; 4-Higiene; 5-Outros")
    let h = (Number(prompt(`Qual categoria do item "${x}": `)))

    // Verificar Categoria Válida

    while (h < 1 || h > 5) {
        console.log(`Categoria Inválida!`)
        console.log()
        h = (Number(prompt(`Digite novamente a categoria do item "${x}": `)))
    }

    //Push para arrays

    nomeitem.push(x)
    valorunitarioitem.push(z)
    quantidadeitem.push(y)
    categoriaitemregular.push(h)
    totalbrutoitem.push(z*y)

    //Adicionar no total final

    totaldeitens = totaldeitens + y

    totalbrutocompratotal = totalbrutocompratotal + (z*y)

    //Calculo dos descontos

    if(h == 1) {
        categoriaitem[0] = categoriaitem[0]+y
        if(y>=5) {
            descontoporitem.push( ((z*y) * 0.08) )
        } else {
            descontoporitem.push(0)}
    } else if(h == 2) {
        categoriaitem[1] = categoriaitem[1]+y
        if(y>=10){
            descontoporitem.push(((z*y) * 0.10))
        } else if (y<=9 && y>=5){
            descontoporitem.push(((z*y) * 0.05))
        }  
    } else if(h == 3) {
        categoriaitem[2] = categoriaitem[2]+y
        if((z*y)>=100){
            descontoporitem.push(((z*y) * 0.12))
        } else {
            descontoporitem.push(((z*y) * 0.03))
        }
    } else if(h == 4) {
        categoriaitem[3] = categoriaitem[3]+y
        if (y % 2 == 0){
            descontoporitem.push(((z*y) * 0.06))
        } else {
            descontoporitem.push(((z*y) * 0.02))
        }
    } else if(h == 5) {
        descontoporitem.push(0)
    }

    // Subtotal Item 

    subtotalitem.push(((z*y)-descontoporitem[i-1]))

    // Mais caro ou mais barato

    if (z > valorunitarioitem[i]){
        let maiscaro = x
    }

    // Somente visualização
    console.log()
    console.log("-".repeat(40))
    console.log()
}

console.log("=== RELATÓRIO FINAL DA COMPRA ===")

for(i=0;i<=quantitenscadastro-1;i++){
    console.log()
    console.log(`Produto: ${nomeitem[i]}`)
    console.log(`Preço unitário: ${valorunitarioitem[i]}`)
    console.log(`Quantidade: ${quantidadeitem[i]}`)
//  console.log(`${categoriaitemregular[i]}`)
    if(categoriaitemregular[i] == 1) {
        console.log(`Categoria do produto: Alimentos`)
    } else if(categoriaitemregular[i] == 2) {
        console.log(`Categoria do produto: Bebidas`)
    } else if(categoriaitemregular[i] == 3) {
        console.log(`Categoria do produto: Limpeza`)
    } else if(categoriaitemregular[i] == 4) {
        console.log(`Categoria do produto: Higiene`)
    } else if(categoriaitemregular[i] == 5) {
        console.log(`Categoria do produto: Outros`)
    }
    console.log(`Subtotal bruto: R$${totalbrutoitem[i].toFixed(2)}`)
    console.log(`Desconto aplicado: R$${descontoporitem[i].toFixed(2)}`)
    console.log(`Subtotal final: R$${subtotalitem[i].toFixed(2)}`)
}

console.log()
console.log("=== RESUMO ===")
console.log(`Total bruto da compra: R$${totalbrutocompratotal.toFixed(2)}`)
//console.log(`Total de descontos: `)
//console.log(`Total final a pagar: `)
console.log(`Total de Itens: ${totaldeitens} unidades`)
if(totaldeitens % 2 == 0){
    console.log(`A quantidade total de itens é par.`)
} else {
    console.log(`A quantidade total de itens é ímpar.`)
}
//console.log(`Produtos com desconto: `)
console.log(`Produto mais caro: ${maiscaro}`)
//console.log(`Produto mais barato: `)
//console.log(`Classificação da compra:`)
