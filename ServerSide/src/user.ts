import * as path from "path";
const Datastore = require("nedb");


export interface IUser {
    _id?: number,
    name: string,
    email: string,
    password: string,
}



export class Worker {
    private db: Nedb;
    constructor() { 
        this.db = new Datastore({
            filename: path.join(__dirname, "user.db"),
            autoload: true
        });
    }


      // Tal como o nodemail o NeDB nao providencia uma API com bases async/await, como tal teremos de o envolver numa promise
      public listuser(): Promise<IUser[]> {
        return new Promise((inResolve, inReject) => {
            this.db.find({}, // é chamado dentro da promise o método find() na DataStore no qual o resultado que será retornado
                             // é o de todos e os dados em cantacts.db (que reresenta todos os contactos)
                (inError: Error | null, inDocs: IUser[]) => { // visto que sabe,os que os objetos que serao retornados sao do tipo IContact podemos usar como argumento o inDcos
                    if (inError) { // e tal como no nodemailer ou rejetamos a promise ou retornamos um array de documentos que contem os nossos objetos
                        inReject(inError);
                    } else {
                        inResolve(inDocs);
                    }
                }
            );
        });

    }


    public addUser(inUser: IUser): Promise<IUser> { 
        return new Promise((inResolve, inReject) => { 
            this.db.insert(inUser,
                (inError: Error | null, inNewDoc: IUser) => {
                    if (inError) {
                        inReject(inError);
                    } else {
                        inResolve(inNewDoc);
                    }
                }
            );
        });
    }


    public logUser(email: string, password: string): Promise<IUser> { 
        return new Promise((inResolve, inReject) => { 
            this.db.find(
                {email: email,
                password: password}, 
                (inError: Error | null, inNewDoc: IUser[]) => { 
                    if (inError) { 
                        inReject(inError);
                    } else {
                        if(inNewDoc[0] !=undefined){
                            inResolve(inNewDoc[0]);
                        }
                        inReject(inError);
                        
                    }
                }
            );
        });
    }



    public deleteUser(inID: string): Promise<void> {
        return new Promise((inResolve, inReject) => {
            this.db.remove({ _id: inID }, {}, //  este método recebe o _id do user e é necessário que exista um user com esse _id-
                (inError: Error | null, inNumRemoved: number) => { // como a callback representa  o número de users removidos, à partida será sempre 1
                                                                    // entap desde que a promise nao seja rejeitada, o user seá sempre removido com sucesso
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