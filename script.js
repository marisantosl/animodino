async function handleFetchClick(estado){

    if (estado==="feliz"){
        emocionImagen.src = "feliz.jpeg";
    }
    else if(estado==="triste"){
        emocionImagen.src = "dino-emo.png";
    }
    else{
        emocionImagen.src = "dino.jpg";
    }
}