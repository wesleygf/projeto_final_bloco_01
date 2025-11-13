import { Produto } from "../model/Produto"
import { IProdutoRepository } from "../repository/IProdutoRepository"
import { colors } from "../util/Colors"

export class ProdutoController implements IProdutoRepository {

    private _listaProdutos : Array<Produto> = new Array<Produto>();
    codigo: number = 0;

    cadastrar(produto: Produto): void {
        this._listaProdutos.push(produto);
        console.log(colors.fg.blue,"\nO produto codigo: "+produto.codigo+
            " foi criado com sucesso!", colors.reset);
    }

    listarTodos(): void {

        if(this._listaProdutos.length === 0){

            console.log(colors.fg.crimson,"Nao ha produtos cadastrados!", colors.reset);

        }else{
            for (let produto of this._listaProdutos){
                produto.visualizar();
            }
        }
        
    }

    buscarPorNome(nome: string): void {

        let encontrado = false
        
        for (let produto of this._listaProdutos){
            if(produto.nome === nome){
                produto.visualizar();
                encontrado = true;
                break;
            }
        }
        if(!encontrado){
            console.log(colors.fg.crimson,"\nO produto nao foi encontrado!", colors.reset);
        }
    }

    atualizar(produto: Produto): void {
        
        let buscaProduto = this.buscarNoArray(produto.codigo);

        if(buscaProduto != null){
            this._listaProdutos[this._listaProdutos.indexOf(buscaProduto)] = produto;
            console.log(colors.fg.blue, "\nO Produto codigo: "+ produto.codigo+
                " foi atualizado com sucesso!", colors.reset);
        }else {
            console.log(colors.fg.crimson,"\nO produto codigo: "+produto.codigo+
                " nao foi encontrado!", colors.reset);
        }
    }

    deletar(codigo: number): void {
        
        let buscaProduto = this.buscarNoArray(codigo);

        if(buscaProduto != null){
            this._listaProdutos.splice(this._listaProdutos.indexOf(buscaProduto), 1);
            console.log(colors.fg.blue, "\nO Produto codigo: "+ codigo+
                " foi apagado com sucesso!", colors.reset);
        }else {
            console.log(colors.fg.crimson,"\nO produto codigo: "+codigo+
                " nao foi encontrado!", colors.reset);
        }
    }

    recomendar(preco: number): void {
        
        let encontrado = false;

        for (let produto of this._listaProdutos){
            if(produto.preco <= preco){
                produto.visualizar();
                encontrado = true;
            }

        }
        if(!encontrado){
            console.log(colors.fg.crimson, "\nNenhum Livro foi encontrado nessa faixa de preco!", colors.reset);
        }

    }
    buscarPorCodigo(codigo: number): void {
        let produto = this.buscarNoArray(codigo);
        if(produto != null){
            produto.visualizar();
        }else {
            console.log(colors.fg.crimson,"\nO produto codigo: "+codigo+
                " nao foi encontrado!", colors.reset);
        }
    }
    vender(codigo: number, quantidade: number): void {
        
        let buscaProduto = this.buscarNoArray(codigo);
        
        if (buscaProduto != null){
            if(buscaProduto.quantidade < quantidade){
                console.log(colors.fg.red,"Quantidade a ser vendida superior ao estoque!", colors.reset);
            }else {
                buscaProduto.quantidade -= quantidade;
                this.atualizar(buscaProduto);
                console.log("Livros restantes no estoque: "+ buscaProduto.quantidade);
            }
            
        }else {
            console.log(colors.fg.red, "O Produto nao foi encontrado!", colors.reset);
        }
        
        
    }

    public gerarCodigo(): number{
        return ++this.codigo;
    }

    public buscarNoArray(codigo: number): Produto | null {
        
        for (let produto of this._listaProdutos){
            if(produto.codigo === codigo){
                return produto;
            }
        }

        return null;
    }


}
