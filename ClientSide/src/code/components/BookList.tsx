// React imports.
import React from "react";

// Material-UI imports.
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemAvatar from "@material-ui/core/ListItemAvatar";
import Avatar from "@material-ui/core/Avatar";
import ListItemText from "@material-ui/core/ListItemText";


/**
 * BookList is a stateful functional component that displays a list of books.
 * Each book is displayed as a ListItem with its name, price, and image.
 * 
 * @param {Object} props - The properties passed to the component.
 * @param {Object} props.state - The state of the component, which includes the list of books to display.
 * @return {ReactElement} - The rendered BookList component.
 */
const BookList = ({ state }) => (

  <List>

    {state.books.map(value => {
      return (
    
            <ListItem key={value} button onClick={() => state.showBook(value._id, value.name, value.price, value.image)}>
              <ListItemAvatar>
                <Avatar src={`${value.image}`} />
              </ListItemAvatar>
              <ListItemText primary={`${value.name}`} />
              <ListItemText primary={`${value.price}`} />
            </ListItem>
      );
    })}

  </List >

); /* End BookList. */

export default BookList;
