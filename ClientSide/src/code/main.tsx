// Style imports.
import "normalize.css";
import "../css/main.css";

// React imports.
import React from "react";
import ReactDOM from "react-dom";

// App imports.
import BaseLayout from "./components/BaseLayout";

import * as Books from "./Books";

import * as User from "./User";


// Render the UI.
const baseComponent = ReactDOM.render(<BaseLayout />, document.body);


// Now go fetch the user's mailboxes, and then their books.
baseComponent.state.showHidePleaseWait(true);


  // Now go fetch the user's books.
async function getBooks() {
  const booksWorker: Books.Worker = new Books.Worker();
  const books: Books.IBook[] = await booksWorker.listBooks();
  books.forEach((inBook) => {
    baseComponent.state.addBookToList(inBook);
  });
}
getBooks().then(() => baseComponent.state.showHidePleaseWait(false));



async function getUser() {
  const userWorker: User.Worker = new User.Worker();
  const user: User.IUser[] = await userWorker.listUser();
  user.forEach((inUser) => {
    baseComponent.state.addUserToList(inUser);
  });
}
getUser().then(() => baseComponent.state.showHidePleaseWait(false));




