import React from "react";
import { useNavigate } from "react-router-dom";

function About(){
    const navigate = useNavigate();
    const goToAbout = () => {
        navigate("/")
 }
 return(
    <div>
        <button onClick={goToAbout}>Aller a Accueil</button>
    </div>
 );
}
export default About;