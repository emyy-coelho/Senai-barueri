/*
let pessoaNome = 'Carlos'
let pessoaSobrenome = 'Silva'
let pessoaIdade = 34
let pessoaGenero = 'M' 
*/
// console.log(pessoaNome, pessoaSobrenome)

const cadastroPessoa = {
    nome: 'Carlos', 
    sobrenome: 'Silva',
    idade: 42,
    genero: 'M',
    acao: function(){
        console.log("Executando ação....")
    }
}
cadastroPessoa.acao()
