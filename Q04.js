const input = require('prompt-sync')();
let produto = input("Digite o nome do produto: ");
let preco = Number(input("Digite o preço: "));
let estoque = Number(input("Digite a quantidade em estoque: "));
let quantidadeSolicitada = Number(input("Digite a quantidade desejada: "));
if (quantidadeSolicitada > estoque) {
    console.log("Estoque insuficiente");
} else {
    let valorTotal = preco * quantidadeSolicitada;

    if (valorTotal > 500) {
        valorTotal = valorTotal * 0.95; // desconto de 5%
    }

    console.log(`Produto: ${produto}`);
    console.log(`Total da compra: R$ ${valorTotal.toFixed(2)}`);
}