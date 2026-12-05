import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useState,useEffect } from "react";


function Detail (){
    const navigate = useNavigate();
    const { id } = useParams();
    const [articleTitle, setArticleTitle] = useState("")
    useEffect(() => {
        setTimeout(()=>{
            if (id === "1") {
                setArticleTitle("Titre de 1 er Article")
            }
            if (id === "2") {
                setArticleTitle("titre de 2 eme Article")
            }
        },500)
    }, [id])

    const handleDeleteAndRedirect = () => {
        console.log("Article supprimé !");
        navigate("/Articles")
    }

    return(
        <div>
            <h2>Détail de l'article #{id}</h2>
            {articleTitle} <br></br>
            <button onClick={handleDeleteAndRedirect}>Supprimer l'Article"</button>
        </div>
    );
}
export default Detail;