function convertidormetrosKilometros(){
    //una variable es un espacio de memoria que sirve para almacenar un valor//
    metros=parseInt(document.getElementById("cajametros").value);
    //operaciom//
    kilometros=metros/1000;
    //carga el valor de la variable a kilometros en la caja de kilometros de la pagina.
    document.getElementById("cajakilometros").value=kilometros;
}
//........................................................................//
function calcularIMC() {
    // Obtener valores
    let peso = parseFloat(document.getElementById("cajapeso").value);
    let altura = parseFloat(document.getElementById("cajaaltura").value);

    // Validar que sean números correctos
    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        alert("Por favor ingresa valores válidos.");
        return;
    }

    // Fórmula IMC
    let imc = peso / (altura * altura);

    // Mostrar resultado con 2 decimales
    document.getElementById("resultadoIMC").value = imc.toFixed(2);

    // Clasificación
    let clasificacion = "";
    if (imc < 18.5) {
        clasificacion = "Bajo peso";
    } else if (imc < 24.9) {
        clasificacion = "Normal";
    } else if (imc < 29.9) {
        clasificacion = "Sobrepeso";
    } else {
        clasificacion = "Obesidad";
    }

    document.getElementById("clasificacionIMC").value = clasificacion;
}

//temperatura//

function celsiusAFahrenheit() {
  let c = parseFloat(document.getElementById("temp").value);
  let f = (c * 9/5) + 32;
  document.getElementById("resultado").innerText = f.toFixed(2) + " °F";
}

function fahrenheitACelsius() {
  let f = parseFloat(document.getElementById("temp").value);
  let c = (f - 32) * 5/9;
  document.getElementById("resultado").innerText = c.toFixed(2) + " °C";
}
