const input = require('prompt-sync')();
let nomeProduto = (input("Digite o nome do produto:"));
let precoProduto =  Number(input("Digite o preço do produto:"));
let quantidadeProduto = Number(input("Digite a quantidade:"));
let desconto = 0;
if (quantidadeProduto > 20){
    desconto = 0.2
}else if (quantidadeProduto > 10){
    desconto = 0.1
}else {
    desconto = 0;
}
let precoFinal = precoProduto * quantidadeProduto * (1-desconto);
console.log(`Produto: ${nomeProduto}`);
console.log(`Quantidade: ${quantidadeProduto}`);
console.log(`Preco final: R$ ${precoFinal}`);