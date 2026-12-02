// Creamos una funcion para comprobar si la respuesta del usuario es correcta
function verificarRespuesta(){
    // guardamos la respuesta del usuario en una variable
    let respuesta1 = document.getElementById("respuesta").value;

    // comprobamos si la respuesta es correcta
    if(respuesta1.toLowerCase() == "tanjiro"){
        alert("¡Correcto! La respuesta es tanjiro");
        // cambiamos el fondo del body a verde para indicar que la respuesta es correcta
        document.body.style.background = "green";

        document.getElementById("resultado").textContent = "¡Correcto! la respuesta es tanjiro";
    }
    else{
        alert("Incorrecto. La respuesta correcta es tanjiro, deverias ver mas anime");
        // cambiamos el fondo del body a rojo para indicar que la respuesta es incorrecta
        document.body.style.background = "red";

        document.getElementById("resultado").textContent = "Incorrecto. La respuesta correcta es tanjiro";
    }
}
