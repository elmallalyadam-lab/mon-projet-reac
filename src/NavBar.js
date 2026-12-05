import react from "react";
import { Link } from "react-router-dom";

function NavBar (){
    return(
        <nav>
            <Link to ="/" > Accueil</Link> |
            <Link to ="/About" > Propos</Link> |
            <Link to= "Articles" > Articles</Link>
        </nav>
    );
}
export default NavBar;