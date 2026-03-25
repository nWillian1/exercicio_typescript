// Passo 1: Criar a tipagem com a função de multiplicar (Comentário usado apenas para uma base de inicio do exercicio)

function multiplica(num1: number, num2: number): number {
    return num1 * num2
}
console.log(multiplica(10, 10));

// Passo 2: Criar a tipagem de nome e retornar uma saudação (Comentário usado apenas para uma base de inicio do exercicio)

type pessoa = {
    nome: string;
}

const usuario: pessoa = {
    nome: 'Willian',
}

function saudacao(nome: string) {
    return `Olá ${nome}`
}
const mensagem = saudacao(usuario.nome);
console.log(mensagem);

