//##########################EXERCÍCIO 1 - CRUD EM MEMÓRIA##########################

//Realize as seguintes operações de um CRUD de produtos id [gerado], nome, categoria e preco) em memória 

//como o exercício diz que não haverá entrada de dados via teclado, as funções serão chamadas 
// sem parâmetros, mas elas estão preparadas para receber os dados necessários para cada operação.
//const prompt = require ('prompt-sync')();

//##########################EXERCÍCIO 2 - CRUD PROMISSE JSON##########################
/*Com base no repository do CRUD de Produtos que manipula os dados:
1) Transforme em uma promise todos os retornos das funções do repository. Realize as alterações necessárias para executar. 
2) Crie um novo repository para salvar e manipular os dados em um arquivo JSON.
- Dica: Utilize as funções JSON.parse() e JSON.stringify() para serializar e desserializar 
os dados na API.
- Sugestão:  Salve a variável autoIncrement em arquivo para mantê-la atualizada 
(para o caso de inserir produto).*/


//Cria a lista de produtos em memória
let listaProdutos = [];
let autoIncremento = 1;

//EXECUTANDO O ITEM 1 DO EXERCÍCIO 2 - TRANSFORMANDO AS FUNÇÕES EM PROMISES
//Promise.resolve() é um método que retorna uma Promise que é resolvida com um valor específico. Ele é usado para criar uma Promise que já está resolvida, ou seja, que já tem um valor disponível. 
//Isso é útil quando você deseja retornar um valor de uma função assíncrona sem precisar criar uma nova Promise manualmente.    

// inserir
function inserirProduto(nome, categoria, preco) {
    const produto = {
        id: autoIncremento++,
        nome,
        categoria,
        preco
    };
    listaProdutos.push(produto);
    console.log('Produto inserido com sucesso!');
    return Promise.resolve(produto);
}

// listar
function listarProdutos() {
    return Promise.resolve(listaProdutos);
}

// buscar por id
function buscarProdutoPorId(id) {
    return Promise.resolve(listaProdutos.find(produto => produto.id === id) || null);
}

// atualizar
function atualizarProduto(id, produtoAtual) {
    let indice = listaProdutos.findIndex(produto => produto.id === id);
    if (indice >= 0) {
        listaProdutos[indice].nome = produtoAtual.nome;
        listaProdutos[indice].categoria = produtoAtual.categoria;
        listaProdutos[indice].preco = produtoAtual.preco;
        console.log('Produto atualizado com sucesso!');
        return Promise.resolve(listaProdutos[indice]);
    } else {
        console.log('Produto não encontrado!');
        return Promise.resolve(null);
    }
}

// deletar
function deletarProduto(id) {
    let indice = listaProdutos.findIndex(produto => produto.id === id);
    if (indice >= 0) {
        const produtoRemovido = listaProdutos.splice(indice, 1)[0];
        console.log('Produto removido com sucesso!');
        return Promise.resolve(produtoRemovido);
    } else {
        console.log('Produto não encontrado!');
        return Promise.resolve(null);
    }
}

// buscar por categoria
function buscarProdutoPorCategoria(categoria) {
    return Promise.resolve(listaProdutos.filter(produto => produto.categoria === categoria));
}

// buscar por nome (like)
function buscarProdutoPorNome(nome) {
    return Promise.resolve(listaProdutos.filter(produto =>
        produto.nome.toUpperCase().includes(nome.toUpperCase())
    ));
}


module.exports = {
    inserirProduto,
    listarProdutos,
    buscarProdutoPorId,
    atualizarProduto,   
    deletarProduto,
    buscarProdutoPorCategoria,
    buscarProdutoPorNome
};
