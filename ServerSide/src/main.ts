//Importação de módulos
import path from "path";
import express,{Express, NextFunction, Request, Response } from "express";

//Importação de módulos de aplicação
import * as Books from "./books";
import {IBook} from "./books";
import * as User from "./user";
import {IUser} from "./user";

//Criação de uma express APP, assim como, de uma middleware que a torne útil

//app.use() function is used to mount the specified middleware function(s) at the path which is being specified
//adiciona middleware/funcionalidades, neste caso adiciona a funcao json() ao express
const app : Express = express() ;
app.use(express.json());

//CORS é um mecanismo de segurança presente nos browsers que garante que apenas certos dominios possam ser chamandos nos servissos REST.

//endpoint "/"
//express.static() - serve para fornecer os recursos estaticos (html, images, CSS files, and JavaScript files, etc.)
//path.join() - junta os dois argumentos e poe normal o resultado do caminho para irmos buscar um ficheiro estatico a nossa maquina
//__dirname - e o caminho da pasta atual
app.use("/", express.static(path.join (__dirname, "../../ClientSide/dist")));

//esta funcao adiciona os headers necessarios a resposta
//inNext() - passa a proxima funcao que esta em stack do middleware
app.use(function(inRequest: Request, inResponse: Response, inNext : NextFunction ) {
    inResponse.header("Access-Control-Allow-Origin", "*");
    inResponse.header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    inResponse.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    inNext();
});

//Registro do path e do method para o endpoint que é utilizado para obter a lista de books.
//app.get() - Routes HTTP GET requests to the specified path with the specified callback functions
app.get("/books", async (inRequest: Request ,inResponse: Response ) => {
    try {
        const booksWorker: Books.Worker = new Books.Worker();
        const books: IBook[] = await booksWorker.listBooks();
        inResponse.json(books); // serialize object into JSON
    } catch (inError) {
        inResponse.send ("error") ;
    }
});

//Registro do path e do method para o endpoint que é utilizado para adicionar um book à lista de books.
app.post("/books", async (inRequest: Request ,inResponse: Response ) => {
    try {
        const booksWorker: Books.Worker = new Books.Worker();
        const book: IBook = await booksWorker.addBook(inRequest.body);
        inResponse.json(book); // for client acknowledgment and future use ( includesID)
    } catch (inError) {
        inResponse.send("error") ;
    }
});

//Registro do path e do method para o endpoint que é utilizado para eliminar um book em especifico.
app.delete("/books/:id", async (inRequest: Request, inResponse: Response) => {
    try {
        const booksWorker: Books.Worker = new Books.Worker();
        await booksWorker.deleteBook(inRequest.params.id);
        inResponse.send("ok");
    } catch ( inError ) {
        inResponse.send("error") ;
    }
});

//Registro do path e do method para o endpoint que é utilizado para obter a lista de users.
//app.get() - Routes HTTP GET requests to the specified path with the specified callback functions
app.get("/user", async (inRequest: Request ,inResponse: Response ) => {
    try {
        const userWorker: User.Worker = new User.Worker();
        const user: IUser[] = await userWorker.listuser();
        inResponse.json(user); // serialize object into JSON
    } catch (inError) {
        inResponse.send ("error") ;
    }
});

//Registro do path e do method para o endpoint que é utilizado para adicionar um user à lista de users.
app.post("/user", async (inRequest: Request ,inResponse: Response ) => {
    try {
        const userWorker: User.Worker = new User.Worker();
        const user: IUser = await userWorker.addUser(inRequest.body);
        inResponse.json(user); // for client acknowledgment and future use ( includesID)
    } catch (inError) {
        inResponse.send("error") ;
    }
});

//Registro do path e do method para o endpoint que é utilizado para eliminar um user em especifico.
app.delete("/user/:id", async (inRequest: Request, inResponse: Response) => {
    try {
        const userWorker: User.Worker = new User.Worker();
        await userWorker.deleteUser(inRequest.params.id);
        inResponse.send("ok");
    } catch ( inError ) {
        inResponse.send("error") ;
    }
});



app.listen(8080);