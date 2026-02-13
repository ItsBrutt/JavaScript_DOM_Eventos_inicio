console.log("Hola mundo");
// QuerySelector es una funcion que permite seleccionar elementos del DOM// # es para seleccionar por id
// . es para seleccionar por clase
// si no se pone nada es para seleccionar por etiqueta
const heading = document.querySelector("#heading");
console.log(heading);

// QuerySelectorAll es una funcion que permite seleccionar todos los elementos del DOM
const parrafos = document.querySelectorAll(".parrafo");
console.log(parrafos);  
// GetElementById es una funcion que permite seleccionar un elemento por su id
const heading2 = document.getElementById("heading");
console.log(heading2);
// GetElementsByClassName es una funcion que permite seleccionar todos los elementos del DOM por su clase
const parrafos2 = document.getElementsByClassName("parrafo");
console.log(parrafos2);