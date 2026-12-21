// web práctica1 - Código JavaScript en archivo independiente 
alert("Esto es una gran oportinidad, no la malgastes");
// practica2.js - Escritura directa y formatos de saltos de línea document.write("Cabecera del <br> documento");
alert("Aceptar cookies, \n y la política de privacidad");
// practica3.js - Declaración de variables y tipos de datos 
var edad = 17; // Variable numérica (sin comillas) 
var saludo = "Adrián Cinos."; // Variable de texto/ String (con comillas) 
var esEstudiante = true; // Variable booleana (true o false) 
document.write(saludo);
// practica4.js - Operaciones aritméticas y cocatación de cadenas
var precioProducto = 10;
var cantidadcomprada = 2;
var costeTotal = precioProducto * cantidadcomprada;

var resumen = " <br> El coste total de nuestros libros: " + costeTotal + "€.";
document.write(resumen);
// practica5.js - Captura de datos del usuario mediante prompt
var nombreUsuario = prompt("Por favor, introduce tu nombre");
var mensajeBienvenida = " <br> Bienvenido/a a nuestro web, " + nombreUsuario;

document.write(mensajeBienvenida);
// practica7.js - Estructura condicional if/else
var edadUsuario = parseInt(prompt("Dime tu edad:"));

if (edadUsuario >= 18) {
    document.write(" <br> Acceso concedido a la web: Eres mayor de edad.");
} else {
    document.write(" <br> Acceso restringido a la web: Eres menor de edad.");
}
// practica9.js - Definición de función ejecutada por el evento onlick function ejecutarMensaje() 
{
    alert("¡Estupendo! Ha entrado correctamente a la página, disfrute");
}
// practica10.js - Lectura de campos de texto de formularios HTML 
function escribe() {
   var textoIngresado = document.getElementsByName('cuadro1')[0].value;
    document.write("Has indicado que  material quieres adquirir: " + textoIngresado);
}