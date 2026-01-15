// Library imports.
import axios, { AxiosResponse } from "axios";

// App imports.
import { config } from "./config";

// Define interface to describe a Book.  Note that we'll only have an _id field when retrieving or adding, so
// it has to be optional.
export interface IBook { _id?: number, name: string, price: string, image: string}


// The worker that will perform Book operations.
export class Worker {


  /**
   * Returns a list of all  from the server.
   *
   * @return An array of objects, on per Book.
   */
  public async listBooks(): Promise<IBook[]> {

    console.log("Books.Worker.listBooks()");

    const response: AxiosResponse = await axios.get(`${config.serverAddress}/Books`);
    return response.data;

  } /* End listBooks(). */


  /**
   * Add a Book to the server.
   *
   * @oaram  inBook The Book to add.
   * @return           The inBook object, but now with a _id field added.
   */
  public async addBook(inBook: IBook): Promise<IBook> {

    console.log("Books.Worker.addBook()", inBook);

    const response: AxiosResponse = await axios.post(`${config.serverAddress}/Books`, inBook);
    return response.data;

  } /* End addBook(). */


  /**
   * Delete a Book from the server.
   *
   * @oaram inID The ID (_id) of the Book to add.
   */
  public async deleteBook(inID): Promise<void> {

    console.log("Books.Worker.deleteBook()", inID);

    await axios.delete(`${config.serverAddress}/Books/${inID}`);

  } /* End deleteBook(). */

  /**
   * Update a Book from the server.
   *
   * @oaram inID The ID (_id) of the Book to add.
   */
  public async UpdateBook(inID,inBook: IBook): Promise<IBook> {

    console.log("Books.Worker.UpdateBook()", inID);

    const response: AxiosResponse = await axios.post(`${config.serverAddress}/Books`, inBook);
    return response.data;

  } /* End UpdateBook(). */


} /* End class. */
