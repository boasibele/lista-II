const input = require('prompt-sync')();
let senhaCorreta = 2569;
let tentativas = "3";
// 1ª tentativa
let senha = Number(input("Digite a senha: "));

if (senha === senhaCorreta) {
    console.log("Acesso permitido");
} else {
    tentativas--;
    console.log(`Senha incorreta. Tentativas restantes: ${tentativas}`);

    // 2ª tentativa
    senha = Number(input("Digite a senha: "));

    if (senha === senhaCorreta) {
        console.log("Acesso permitido");
    } else {
        tentativas--;
        console.log(`Senha incorreta. Tentativas restantes: ${tentativas}`);

        // 3ª tentativa
        senha = Number(input("Digite a senha: "));

        if (senha === senhaCorreta) {
            console.log("Acesso permitido");
        } else {
            tentativas--;
            console.log("Acesso bloqueado");
        }
    }
}
