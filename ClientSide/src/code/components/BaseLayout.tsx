// React imports.
import React, { Component } from "react";

// App imports.
import Toolbar from "./Toolbar";
import Footer from "./Footer";
import BookList from "./BookList";
import Login from "./Login";
import Register from "./Register";
import BookView from "./BookView";
import WelcomeView from "./WelcomeView";
import { createState } from "../state";


/**
 * BaseLayout.
 */
class BaseLayout extends Component {
  /**
   * State data for the app.  This also includes all mutator functions for manipulating state.  That way, we only
   * ever have to pass this entire object down through props (not necessarily the best design in terms of data
   * encapsulation, but it does have the benefit of being quite a bit simpler).
   */
  state = createState(this);


  /**
   * Render().
   */
  render() {

    return (

      <div className="appContainer">
        <div className="toolbar" ><Toolbar state={this.state} /></div>
        <div className="centerArea">
          {this.state.currentView === "welcome" && <WelcomeView state={this.state}/>} 
          {this.state.currentView === "login" && <Login state={this.state} />}
          
          {this.state.currentView === "register" && <Register state={this.state}/>}

          {(this.state.currentView === "book" || this.state.currentView === "bookAdd") &&
            <BookView state={this.state} />
          }
          {this.state.currentView === "book" || this.state.currentView === "bookAdd" && <BookList state={this.state} />}


        </div>
        <div className="footer"><Footer state={this.state} /></div>
      </div>
    );


  } /* End render(). */


} /* End class. */

export default BaseLayout;
