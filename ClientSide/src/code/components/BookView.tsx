// React imports.
import React from "react";

// Material-UI imports.
import Button from "@material-ui/core/Button";
import { TextField } from "@material-ui/core";
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import BookIcon from '@mui/icons-material/Book';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

/**
 * BookView.
 */
const BookView = ({ state }) => (

  <form>
     <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} style={{ justifyContent: 'center', marginLeft: 550, marginRight: 550, marginBottom: 170 }}>
     <Box
        sx={{
          marginTop: 15,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Avatar sx={{ m: 1 }} style={{ color: "black", backgroundColor: '#088F8F' }}>
            <BookIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Book List
        </Typography>
        <TextField margin="dense" id="bookName" label="BookName" value={state.bookName} variant="outlined"
          InputProps={{ style: { color: "#000000" } }}  style={{ width: 260 }}
          onChange={state.fieldChangeHandler} />
        <br />
        <TextField margin="dense" id="bookPrice" label="Price " value={state.bookPrice} variant="outlined"
          InputProps={{ style: { color: "#000000" } }}  style={{ width: 260 }}
          onChange={state.fieldChangeHandler} />
        <br />
        <TextField margin="dense" id="bookImage" label="ImageLink" value={state.bookImage} variant="outlined"
          InputProps={{ style: { color: "#000000" } }}  style={{ width: 260 }}
          onChange={state.fieldChangeHandler} />
        <br />
        { /* Hide.show buttons as appropriate.  Note that we have to use this form of onClick() otherwise the event  */}
        { /* object would be passed to addBook() and the branching logic would fail. */}
        {state.currentView === "bookAdd" &&
          <Button variant="contained" color="primary" size="small" style={{ marginBottom: 10,marginTop: 10, marginRight: 10, color: "black", backgroundColor: '#088F8F' }}
            onClick={state.saveBook}>
            Save
          </Button>
        }
        {state.currentView === "book" &&
          <Button variant="contained" color="primary" size="small" style={{ marginTop: 10, marginRight: 160, marginBottom: 17, color: "black", backgroundColor: '#088F8F' }}
            onClick={state.deleteBook}>
            Delete
          </Button>
        }
        {state.currentView === "book" &&
          <Button variant="contained" color="primary" size="small" style={{ marginTop: -48, marginBottom: 17,marginLeft: 110, color: "black", backgroundColor: '#088F8F' }}
            onClick={state.saveBook}>
            Update
          </Button>
        }
        </Box>
    </Grid>
  </form>

); /* BookView. */


export default BookView;
