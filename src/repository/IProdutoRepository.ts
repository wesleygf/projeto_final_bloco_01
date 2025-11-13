import { Produto } from "../model/Produto"

export interface IProdutoRepository{

    cadastrar(produto: Produto): void;
    listarTodos(): void;
    buscarPorNome(nome: string): void;
    atualizar(produto: Produto): void;
    deletar(produto: Produto): void;

    /*
    recomendar(preco: number): void;
    buscarPorCodigo(codigo: number): void;
    vender(produto: Produto, quantidade: number): void;
    */

}