// React imports.
import React from "react";

// Material-UI imports.
import Button from "@material-ui/core/Button";
import LoginIcon from '@mui/icons-material/Login';
import HowToRegIcon from '@mui/icons-material/HowToReg';

/**
 * Toolbar.
 */
const Toolbar = ({ state }) => (

    <div id="nav" style={{height:100,backgroundColor: 'black' }} >
    <Button variant="contained" color="primary" size="small" style={{ float:"right" ,color:"black", backgroundColor: '#088F8F',marginRight:10,marginLeft:10,marginTop:30}}
      onClick={ () => state.showRegister() } >
      <HowToRegIcon style={{ marginRight:10 }} />Register
    </Button>
    <Button variant="contained" color="primary" size="small" style={{ float:"right",marginLeft:10,marginTop:30,color:"black", backgroundColor: '#088F8F'}}
      onClick={ state.showLogin } >
      <LoginIcon style={{ marginRight:10 }} />Login
    </Button>
    <Button size="small" style={{ color:"black"}}
      onClick={ state.showAddBook } > <img src={require('../../images/imagebook.png')} style={{width:130,height:80,float:"left"}}/>
    </Button>
   
  </div>


);


export default Toolbar;
