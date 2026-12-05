import React from "react";
import { Link } from "react-router-dom";

function Articles (){

    return(
        <div>
            <h1>Liste des articles : l’article 2</h1>
            <Link to="/Articles/1">Article 1</Link> 
            <Link to="/Articles/2">Article 2</Link>
        </div>
    );
}
export default Articles ;