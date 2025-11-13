export abstract class Produto{

    private _codigo: number;
    private _preco: number;
    private _nome: string;
    private _quantidade: number;
    private _ano: number;

    constructor (codigo: number, preco: number, nome: string, quantidade: number, ano: number) {
        this._codigo = codigo;
        this._preco = preco;
        this._nome = nome;
        this._quantidade = quantidade;
        this._ano = ano;
    }

    public get codigo(): number{
        return this._codigo;
    }

    public set codigo(codigo: number){
        this._codigo = codigo;
    }

    public get preco(): number{
        return this._preco;
    }

    public set preco(preco: number){
        this._preco = preco;
    }

    public get nome(): string{
        return this._nome;
    }

    public set nome(nome: string){
        this._nome = nome;
    }

    public get quantidade(): number{
        return this._quantidade
    }

    public set quantidade(quantidade: number){
        this._quantidade = quantidade;
    }

    public get ano(): number{
        return this._ano
    }

    public set (ano: number){
        this._ano = ano;
    }

    public visualizar(): void {

        console.log("\n\n*****************************************************");
        console.log("Dados do Produto:");
        console.log("*****************************************************");
        console.log("Codigo: "+ this._codigo);
        console.log("Nome: " + this._nome);
        console.log("Preco: "+ this._preco.toFixed(2));
        console.log("Quantidade: " + this._quantidade);
        console.log("Ano: "+ this._ano);
    }

}