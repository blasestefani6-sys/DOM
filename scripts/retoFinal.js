const boton1 = document.getElementById("boton");
const titulo = document.getElementById("titulo");

boton1.addEventListener("click", function(){
    document.body.style.backgroundColor = "#ce6bc4";
   
    titulo.textContent = "Has cambiado el DOM";
}); 
