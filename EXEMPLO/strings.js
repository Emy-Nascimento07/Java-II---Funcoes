// 1 - Formatação de string com funções

let nomeSujo = "EmILLY     raissa NAScimento   ";

const formatarNomeParaExibicao = (nomeSujo) => {
    const nomeLimpo = nomeSujo.trim().toLowerCase(); // Tira espaços em branco + Letra minúscula
    console.log(nomeLimpo);
    const partes = nomeLimpo.split(" "); // Quebra o nome em partes usando o espaço como separador e coloca em um array
    console.log(partes);

    // Pega o primeiro e o último nome com elegância
    const primeiroNome = partes[0]; // Primeiro nome = primeira parte do array
    console.log(primeiroNome);
    const ultimoNome = partes[partes.length - 1]; // Ultimo nome = última parte do array
    console.log(ultimoNome);
    return `${primeiroNome} ${ultimoNome}`.toUpperCase(); // Retorna o nome formatado em letras maiúsculas
};

console.log(`1. Formatando string com funções:`);
console.log(formatarNomeParaExibicao(nomeSujo));
console.log(`-------------------------------------`);

// -------------------------------------------------------------------- //