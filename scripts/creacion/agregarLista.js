
function agregarElemento(){
    if(document.getElementById("textoInsertado").value==="")
        alert("Por favor, escriba algun texto")
    else{

        let textoEntrado= document.getElementById("textoInsertado").value;
        //let textoEntrado=elemetoInput.value;
        const lista = document.getElementById("lista");
        const nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = textoEntrado;
        lista.appendChild(nuevoElemento);
        document.getElementById("textoInsertado").value="";
    }
    
}

const boton = document.getElementById("buttonAgregar")

boton.addEventListener("click",agregarElemento)


