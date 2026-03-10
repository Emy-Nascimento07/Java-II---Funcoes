// Desafio 
console.log(`Desafio:`);

console.log(`1.1 - Formatar nome do cliente:`);
//1

const cliente = "     josé    ramiro da silva      ";
const valorTransacao = "1550,45";
const dataVencimento2 = "2026-05-10";

const formatarNome = (cliente) => {
    const nomeMinusculo = cliente.trim().toLowerCase(); // Tira espaços em branco + Letra minúscula
    
    const nomeSeparado = nomeMinusculo.split(" "); // Quebra o nome em partes usando o espaço como separador e coloca em um array
    
    let primeiroNome = nomeSeparado[0];
    const primeiroNomeFormatado = primeiroNome.charAt(0).toUpperCase() + primeiroNome.slice(1); // Primeiro nome = primeira parte do array
    console.log(`Primeiro nome formatado: ${primeiroNomeFormatado}.`)
    
    let ultimoNome = nomeSeparado[nomeSeparado.length - 1];
    const ultimoNomeFormatado = ultimoNome.charAt(0).toUpperCase() + ultimoNome.slice(1); // Remove o primeiro caractere ao formar a substring
    console.log(`Sobrenome formatado: ${ultimoNomeFormatado}.`)

    const nomeFormatado = primeiroNomeFormatado + ultimoNomeFormatado;
    console.log(`Nome após formatação: ${primeiroNomeFormatado} ${ultimoNomeFormatado}.`)
}
console.log(formatarNome(cliente));

// 2
console.log(`1.2 - Formatar valor da transação:`);
const formatarValor = (valorTransacao) => {
    const valorFormatado = parseFloat(valorTransacao.replace(",", "."));
    console.log(valorFormatado);
}

console.log(formatarValor(valorTransacao));
// 3
console.log(`1.3 - Criar token de segurança:`);
const tokenSeguranca = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(`Token de Segurança gerado: ${tokenSeguranca(1000, 9999)}`);
console.log(` `)
// 4
console.log(`1.4 - Criar função de multas baseada nas datas:`);
const multa = 1.1;
const dataAtual = new Date()
console.log(`Data atual: ${dataAtual}.`);
let valorExemplo = 559.99

const aplicarMulta = (dataAtual, dataVencimento2) => {
    if (dataAtual > dataVencimento2) {
        valorExemplo = valorExemplo * (multa)
    }
    else {
        valorExemplo = valorExemplo
    }
    return valorExemplo;
};

console.log(`Valor à ser pago após análise de multa: R$${aplicarMulta(dataAtual, dataVencimento2)}`);
console.log("------------------------")