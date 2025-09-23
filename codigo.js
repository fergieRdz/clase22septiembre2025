function convertidormetrosKilometros(){
    //una variable es un espacio de memoria que sirve para almacenar un valor//
    metros=parseInt(document.getElementById("cajametros").value);
    //operaciom//
    kilometros=metros/1000;
    //carga el valor de la variable a kilometros en la caja de kilometros de la pagina.
    document.getElementById("cajakilometros").value=kilometros;
}