//##########################EXERCÍCIO 2 - CRUD PROMISSE JSON##########################
/*Com base no repository do CRUD de Produtos que manipula os dados:
1) Transforme em uma promise todos os retornos das funções do repository. Realize as alterações necessárias para executar. 
2) Crie um novo repository para salvar e manipular os dados em um arquivo JSON.
- Dica: Utilize as funções JSON.parse() e JSON.stringify() para serializar e desserializar 
os dados na API.
- Sugestão:  Salve a variável autoIncrement em arquivo para mantê-la atualizada 
(para o caso de inserir produto).*/


//EXECUTANDO O ITEM 2 DO EXERCÍCIO 2 - CRIAÇÃO DE UM REPOSITORY PARA MANIPULAR DADOS EM UM ARQUIVO JSON
//Para manipular arquivos JSON em Node.js, podemos usar o módulo 'fs' para ler e escrever arquivos. 
//As funções JSON.parse() e JSON.stringify() são usadas para converter entre objetos JavaScript e strings JSON.     


//VERSÃO ASSINCRONA CONFORME SOLICITADO EM AULA
//Cria o módulo fs para manipular arquivos. o promises é uma versão do módulo fs que retorna Promises,
// facilitando o uso de async/await.


const fs = require('fs').promises;

//arquivo JSON
const dataFile = 'produtos.json';

//JavaScript toda função marcada com async já retorna automaticamente uma Promise. Por isso não precisa mais usar Promise.resolve() 
// para retornar uma Promise, basta usar return normalmente. O async/await é uma sintaxe mais simples e legível para lidar
// com Promises.


// Função auxiliar para carregar dados do arquivo de forma assincrona
//inclusão de um try catch para garantir que se o arquivo ainda não existir, ele seja criado com uma estrutura inicial, 
// evitando erros de leitura. Assim, a função carregarDados tenta ler o arquivo e, se não encontrar, cria um novo arquivo
//  com uma estrutura inicial contendo uma lista de produtos vazia e um contador de auto-incremento começando em 1.

async function carregarDados() {
    try {
        const result = await fs.readFile(dataFile, 'utf-8');
        return JSON.parse(result);
    } catch (err) {
        // Se não existir, cria um arquivo inicial
        const dados = { listaProdutos: [], autoIncremento: 1 };
        await fs.writeFile(dataFile, JSON.stringify(dados, null, 2));
        return dados;
    }
}

// Função auxiliar para salvar dados no arquivo
async function salvarDados(dados) {
    await fs.writeFile(dataFile, JSON.stringify(dados, null, 2));
}

// inserir
async function inserirProduto(nome, categoria, preco) {
    const dados = await carregarDados();
    const produto = {
        id: dados.autoIncremento++,
        nome,
        categoria,
        preco
    };
    dados.listaProdutos.push(produto);
    await salvarDados(dados);
    console.log('Produto inserido com sucesso!');
    return (produto);
}

// listar
async function listarProdutos() {
    const dados = await carregarDados();
    return dados.listaProdutos;
}

// buscar por id
async function buscarProdutoPorId(id) {
    const dados = await carregarDados();
    return dados.listaProdutos.find(p => p.id === id) || null;
}

// atualizar
async function atualizarProduto(id, produtoAtual) {
    const dados = await carregarDados();
    let indice = dados.listaProdutos.findIndex(p => p.id === id);
    if (indice >= 0) {
        dados.listaProdutos[indice].nome = produtoAtual.nome;
        dados.listaProdutos[indice].categoria = produtoAtual.categoria;
        dados.listaProdutos[indice].preco = produtoAtual.preco;
        await salvarDados(dados);
        console.log('Produto atualizado com sucesso!');
        return dados.listaProdutos[indice];
    }
    console.log('Produto não encontrado!');
    return null;
}

// deletar
async function deletarProduto(id) {
    const dados = await carregarDados();
    let indice = dados.listaProdutos.findIndex(p => p.id === id);
    if (indice >= 0) {
        const removido = dados.listaProdutos.splice(indice, 1)[0];
        await salvarDados(dados);
        console.log('Produto removido com sucesso!');
        return await removido;
    }
    console.log('Produto não encontrado!');
    return await null;
}
// buscar por categoria
async function buscarProdutoPorCategoria(categoria) {
    const dados = await carregarDados();
    return dados.listaProdutos.filter(p => p.categoria === categoria);
}

// buscar por nome (like)
async function buscarProdutoPorNome(nome) {
    const dados = await carregarDados();
    return dados.listaProdutos.filter(p =>
        p.nome.toUpperCase().includes(nome.toUpperCase())
    );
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