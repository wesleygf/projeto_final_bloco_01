import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";

export function main() {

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
        // TODO: console.log("            6 -  Recomendar Livro por tipo            ");
        // TODO: console.log("            7 - Buscar Livro por autor                            ");
        // TODO: console.log("            8 -       ");
        console.log("            9 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", colors.reset);


            

    }
}