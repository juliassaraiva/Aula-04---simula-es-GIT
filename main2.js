//##########################EXERCÍCIO 2 - CRUD PROMISSE JSON##########################
/*Com base no repository do CRUD de Produtos que manipula os dados:
1) Transforme em uma promise todos os retornos das funções do repository. Realize as alterações necessárias para executar. 
2) Crie um novo repository para salvar e manipular os dados em um arquivo JSON.
- Dica: Utilize as funções JSON.parse() e JSON.stringify() para serializar e desserializar 
os dados na API.
- Sugestão:  Salve a variável autoIncrement em arquivo para mantê-la atualizada 
(para o caso de inserir produto).*/


//VERSÃO ASSINCRONA CONFORME SOLICITADO EM AULA
//Cria o módulo fs para manipular arquivos. o promises é uma versão do módulo fs que retorna Promises,
// facilitando o uso de async/await.

//ajuste do repository para usar o JSON
const repo = require('./repository/produto_repository_json');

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

//await repo.deletarProduto(3);
console.log("Produto removido: ", await repo.deletarProduto(5));
console.log("Lista após exclusão:", await repo.listarProdutos());

console.log("Produtos da categoria 'Periféricos':", await repo.buscarProdutoPorCategoria("Periféricos"));

console.log("Produtos com nome contendo 'note':", await repo.buscarProdutoPorNome("note"));
}

//executa os testes
testes();
