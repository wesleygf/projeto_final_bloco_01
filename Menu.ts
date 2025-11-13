import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Livro } from "./src/model/Livro";

export function main() {

    let opcao: number;

    let livro: Livro = new Livro(1, 25, "Guerra dos mundos", 5, 1980, "Abril", "Wesley");;

    while (true) {

        console.log(colors.bg.green, colors.fg.bluestrong,
            "*****************************************************");
        console.log("                                                     ");
        console.log("                   Livraria Lunar                    ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Livro                      ");
        console.log("            2 - Listar todos os Livros               ");
        console.log("            3 - Buscar Livro por nome                ");
        console.log("            4 - Atualizar Dados do Livro             ");
        console.log("            5 - Apagar Livro                         ");
        // TODO: console.log("            6 - Recomendar Livro por preco            ");
        // TODO: console.log("            7 - Buscar Livro por codigo                            ");
        // TODO: console.log("            8 - Vender Livro      ");
        console.log("            9 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 9) {
            console.log(colors.fg.magenta, "\nLivraria Lunar - Livros que te vao te levar longe!");

            console.log(colors.reset, "");
            process.exit(0);
        }
        
        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong,"\n\nCadastrar Livro\n\n", colors.reset);

                keyPress();
                break;
            
            case 2:
                console.log(colors.fg.whitestrong,"\n\nListar todos os Livros\n\n", colors.reset);

                livro.visualizar();

                keyPress();
                break;

            case 3:
                console.log(colors.fg.whitestrong,"\n\nBuscar Livro por nome\n\n", colors.reset);

                keyPress();
                break;
            
            case 4:
                console.log(colors.fg.whitestrong,"\n\nAtualizar Dados do Livro\n\n", colors.reset);

                keyPress();
                break;

            case 5:
                console.log(colors.fg.whitestrong,"\n\nApagar Livro\n\n", colors.reset);

                keyPress();
                break;

            /*case 6:
                console.log(colors.fg.whitestrong,"\n\nRecomendar Livro por preco\n\n", colors.reset);

                keyPress();
                break;

            case 7:
                console.log(colors.fg.whitestrong,"\n\nBuscar Livro por codigo\n\n", colors.reset);

                keyPress();
                break;

            case 8:
                console.log(colors.fg.whitestrong,"\n\nVender Livro\n\n", colors.reset);

                keyPress();
                break;
            */

            default:
                console.log(colors.fg.whitestrong, "\nOpção Inválida!\n", colors.reset);

                keyPress()
                break;
        }


    }
}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();