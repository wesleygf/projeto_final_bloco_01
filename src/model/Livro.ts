import { Produto } from "./Produto";

export class Livro extends Produto {

    private _editora: string;
    private _autor: string;

    constructor(codigo: number, preco: number, nome: string, quantidade: number, ano: number, editora: string, autor: string){
        super(codigo, preco, nome, quantidade, ano);
        this._editora = editora;
        this._autor = autor;
    }

    public get editora(){
        return this._editora;
    }
    public set editora(editora: string){
        this._editora = editora;
    }

    public get autor(){
        return this._autor;
    }
    public set autor(autor: string){
        this._autor = autor;
    }

    public visualizar(){
        super.visualizar();
        console.log("Autor: " + this._autor);
        console.log("Editora: " + this._editora);
    }

}