// El principal objetivo de este desafío es fortalecer tus habilidades en 
// lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let ListaAmigos = [];
let NombreDeAmigo = ("");
let NombreIncorrecto = ("");
let listaHtml = ("");

function agregarAmigo() {
    NombreDeAmigo = document.getElementById("amigo").value;

    if(NombreDeAmigo == NombreIncorrecto) {
        alert("Por favor, ingrese un nombre valido");
    }else{
        ListaAmigos.push(NombreDeAmigo);
        console.log(ListaAmigos);
    }
    LimpiarCaja();
}

function VerListado() {

    for (var i = 0; i <= ListaAmigos.length(); i++) {
        listaHtml = "";
        listaHtml += "<li>" + ListaAmigos[i] + "</li>";
        console.log(ListaAmigos[i]);
    }
    document.getElementById("listaAmigos").innerHTML = listaHtml;
    
}

function LimpiarCaja() {
    document.getElementById("amigo").value = "";
}