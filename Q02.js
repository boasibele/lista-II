const input = require('prompt-sync')();
let numero = Number(input("digite um numero"));
if (numero  >= 0){
    console.log("numero positivo")
}else{
    console.log("numero negativo")
}
if (numero % 2 ===0){
    console.log("numero par");
} else{
    console.log ("numero impar");
}