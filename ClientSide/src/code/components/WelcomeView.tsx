import React from "react";


/**
 * WelcomeView is a functional React component that displays a welcome message.
 * 
 * @param {Object} props - The properties passed to the component.
 * @param {Object} props.state - The state of the component.
 * 
 * @returns {JSX.Element} - The JSX element to render.
 */
const WelcomeView = ({ state }) => (
  <div style={{ position: "relative", top: "40%", textAlign: "center", color: "black" }}>
    <h1>
      Welcome!
    </h1>
  </div>
);
export default WelcomeView;