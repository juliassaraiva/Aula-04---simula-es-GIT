//Realize as seguintes operações de um CRUD de produtos id [gerado], nome, categoria e preco) em memória 

//como o exercício diz que não haverá entrada de dados via teclado, as funções serão chamadas 
// sem parâmetros, mas elas estão preparadas para receber os dados necessários para cada operação.


//Cria a lista de produtos em memória
let listaProdutos = [];
let autoIncremento = 1;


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
    return produto;
}

// listar
function listarProdutos() {
    return listaProdutos;
}

// buscar por id
function buscarProdutoPorId(id) {
    return listaProdutos.find(produto => produto.id === id) || null;
}

// atualizar
function atualizarProduto(id, produtoAtual) {
    let indice = listaProdutos.findIndex(produto => produto.id === id);
    if (indice >= 0) {
        listaProdutos[indice].nome = produtoAtual.nome;
        listaProdutos[indice].categoria = produtoAtual.categoria;
        listaProdutos[indice].preco = produtoAtual.preco;
        console.log('Produto atualizado com sucesso!');
        return listaProdutos[indice];
    } else {
        console.log('Produto não encontrado!');
        return null;
    }
}

// deletar
function deletarProduto(id) {
    let indice = listaProdutos.findIndex(produto => produto.id === id);
    if (indice >= 0) {
        const produtoRemovido = listaProdutos.splice(indice, 1)[0];
        console.log('Produto removido com sucesso!');
        return produtoRemovido;
    } else {
        console.log('Produto não encontrado!');
        return null;
    }
}

// buscar por categoria
function buscarProdutoPorCategoria(categoria) {
    return listaProdutos.filter(produto => produto.categoria === categoria);
}

// buscar por nome (like)
function buscarProdutoPorNome(nome) {
    return listaProdutos.filter(produto =>
        produto.nome.toUpperCase().includes(nome.toUpperCase())
    );
}


//Para testar, realize apenas chamadas de funções do próprio
//  código (sem entrada de dados).

// Testes
inserirProduto("Notebook", "Eletrônicos", 3500);
inserirProduto("Mouse", "Eletrônicos", 120);
inserirProduto("Camiseta", "Vestuário", 80);

console.log("Lista de produtos:", listarProdutos());

console.log("Buscar produto por ID (2):", buscarProdutoPorId(2));

console.log("Buscar produto por ID (3):", buscarProdutoPorId(3));

atualizarProduto(2, { nome: "Mouse Gamer", categoria: "Periféricos", preco: 200 });
console.log("Lista após atualização:", listarProdutos());

deletarProduto(3);
console.log("Lista após exclusão:", listarProdutos());

console.log("Produtos da categoria 'Periféricos':", buscarProdutoPorCategoria("Periféricos"));

console.log("Produtos com nome contendo 'note':", buscarProdutoPorNome("note"));


//Após concluir as operações, refatore o código separando as funções em um outro arquivo 
//(chamarei de     produto_repository.js na pasta repository) como um módulo. 
//O código principal (chamarei de main.js) deverá chamar esse arquivo.
//Procure por módulos, module.exports e require para importar as operações no arquivo main.js