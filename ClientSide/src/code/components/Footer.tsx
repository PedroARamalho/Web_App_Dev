// React imports.
import React from "react";
import Typography from '@mui/material/Typography';


/**
 * Footer é um componente React que exibe o rodapé da aplicação.
 *
 * @param {Object} state O estado da aplicação.
 * @returns {JSX} O componente renderizado.
 */
const Footer = ({ state }) => (
    <Typography variant="body2" color="#088F8F" align="right" style={{ height: 50, backgroundColor: "black" }}>
      {'Copyright © LivraRia 2023'}
    </Typography>
  );
  export default Footer;