//AJUSTADO PARA EXECUÇÃO ASSINCRONA CONFORME SOLICITADO EM AULA
// main.js
//ATENTAR PARA ESTE CAMINHO, POIS O . NA FRENTE VAI SUBINDO AS PASTAS. OUTROSSIM, VERIFIQUE
//ONDE VOCE ESTA ANTES DE RODAR O CODIGO, POIS SE ESTIVER EM OUTRA PASTA, O CAMINHO PARA O REPOSITORY PODE FICAR ERRADO.

const repo = require('./repository/produto_repository');

// Testes
  
async function testes() {       
     await repo.inserirProduto("Notebook", "Eletrônicos", 3500);
     await repo.inserirProduto("Mouse", "Eletrônicos", 120);
     await repo.inserirProduto("Camiseta", "Vestuário", 80);        


console.log("Lista de produtos:", await repo.listarProdutos());

console.log("Buscar produto por ID (2):", await repo.buscarProdutoPorId(2));

console.log("Buscar produto por ID (3):", await repo.buscarProdutoPorId(3));

await repo.atualizarProduto(2, { nome: "Mouse Gamer", categoria: "Periféricos", preco: 200 });
console.log("Lista após atualização:", await repo.listarProdutos());

//await repo.deletarProduto(1);
console.log("Produto removido: ", await repo.deletarProduto(1));
console.log("Lista após exclusão:", await repo.listarProdutos());

console.log("Produtos da categoria 'Periféricos':", await repo.buscarProdutoPorCategoria("Periféricos"));

console.log("Produtos com nome contendo 'note':", await repo.buscarProdutoPorNome("note"));

}

//executa os testes
testes();