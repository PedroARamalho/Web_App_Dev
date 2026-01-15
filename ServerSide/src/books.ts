import * as path from "path";
const Datastore = require("nedb");

//IBook é uma interface que descreve um livro e que é necessária para adicionar, listar e eleiminar operações de livros.
//Quando se adiciona um livro, caso não seja identificado um id, o NeDB irá associar um id automaticamente.
export interface IBook {
    _id?: number,
    name: string,
    price: string,
}


// Um objeto do tipo NeDB Datastore, que será criado, bem como o path para a books.db.
// A Nedb carrega o ficheiro aotumaticamente caso ainda não exista é criado.
export class Worker {
    private db: Nedb;
    constructor() { 
        this.db = new Datastore({
            filename: path.join(__dirname, "books.db"),
            autoload: true
        });
    }

    // Tal como o nodemail o NeDB nao providencia uma API com bases async/await, como tal teremos de o envolver numa promise
    public listBooks(): Promise<IBook[]> {
        return new Promise((inResolve, inReject) => {
            this.db.find({}, // é chamado dentro da promise o método find() na DataStore no qual o resultado que será retornado
                             // é o de todos e os dados em books.db (que reresenta todos os livros)
                (inError: Error | null, inDocs: IBook[]) => { // visto que sabe,os que os objetos que serao retornados sao do tipo IBook podemos usar como argumento o inDcos
                    if (inError) { // e tal como no nodemailer ou rejetamos a promise ou retornamos um array de documentos que contem os nossos objetos
                        inReject(inError);
                    } else {
                        inResolve(inDocs);
                    }
                }
            );
        });

    }

    public addBook(inBook: IBook): Promise<IBook> { // inBook como primeiro argumento
        return new Promise((inResolve, inReject) => { // este método passa o objeto adicionaodo para a callback que irºa possuir um campo _id, sendo esse obejto rentornado caller e ao client, de maneira a aparecer no ecrã
            this.db.insert(inBook,
                (inError: Error | null, inNewDoc: IBook) => {
                    if (inError) {
                        inReject(inError);
                    } else {
                        inResolve(inNewDoc);
                    }
                }
            );
        });
    }
    
    public deleteBook(inID: string): Promise<void> {
        return new Promise((inResolve, inReject) => {
            this.db.remove({ _id: inID }, {}, //  este método recebe o _id do livro e é necessário que exista um livro com esse _id-
                (inError: Error | null, inNumRemoved: number) => { // como a callback representa  o número de livros removidos, à partida será sempre 1
                                                                    // entap desde que a promise nao seja rejeitada, o livro seá sempre removido com sucesso
                    if (inError) {
                        inReject(inError);
                    } else {
                        inResolve();
                    }
                }
            );
        });
    }
}