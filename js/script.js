//FUNCIONES BÁSICAS

function suma(a, b) {
    return a + b;
}

let sumaFlecha = (a, b) => a + b;

function mostrarOperacion() {
    let resultado = suma(2, 4);
    console.log("2 + 4 = " + resultado);

    let resultadoFlecha = sumaFlecha(10, 15);
    console.log("10 + 15 = " + resultadoFlecha);
}

//ALERTA CON INTERVALO
function mostrarAlerta() {
    alert("Ya pasaron 10 segundos desde que cargó la página");
}

let intervalo55segundos = setInterval(mostrarAlerta, 10000);

function detenerIntervalo() {
    clearInterval(intervalo55segundos);
}

//CAMBIAR TEXTO DEL SUBTÍTULO

let textoDeReemplazo = "Explora las novedades del mundo gamer";

function cambiarTextoSubtitulo() {
    let idABuscar = "subtitulo";
    let subtitulo = document.getElementById(idABuscar);

    console.log("Este es el subtítulo que obtuve", subtitulo);

    if (subtitulo !== null) {
        subtitulo.innerText = textoDeReemplazo;
    }
    else {
        console.warn("No existe una etiqueta con el ID subtitulo");
    }
}

//CAMBIAR FONDO DE INPUTS
function cambiarFondoDeInputs() {
    let inputs = document.getElementsByTagName("input");
    console.log("Todos los inputs", inputs);

    for (let input of inputs) {
        input.style.backgroundColor = "lightblue";
    }
}

//CAMBIAR COLOR DEL TEXTO

function cambiarColorTexto(elemento) {
    elemento.classList.toggle("rojo");
}

//CAMBIAR TAMAÑO DE TEXTO

function cambiarTamañoTexto() {
    let etiquetas = document.querySelectorAll("h2");
    console.log("Etiquetas", etiquetas);

    for (let etiqueta of etiquetas) {
        etiqueta.style.fontSize = "2em";
    }
}

//IDENTIFICAR CLICK
function identificaSobreQuienHicisteClick(elemento) {
    if (elemento.hasAttribute("name")) {
        console.log("Hiciste click en el elemento " + elemento.getAttribute("name"));
    }
    else {
        console.log("El elemento sobre el que hiciste click no tiene nombre");
    }
}

//VALIDAR FORMULARIO
function validarFormulario() {
    let nombre = document.getElementById("nombre");
    let correo = document.getElementById("correo");
    let mensaje = document.getElementById("mensaje");
    let respuesta = document.getElementById("respuesta");

    if (nombre.value === "" || correo.value === "" || mensaje.value === "") {
        respuesta.innerText = "Por favor, completa todos los campos.";
        respuesta.style.color = "red";
    } else {
        respuesta.innerText = "Formulario enviado correctamente.";
        respuesta.style.color = "lightgreen";
    }
}

//CLASE PARA CREAR DOM
class CreadoraDom {

    elementoPadre = null;

    constructor(elemento) {
        this.elementoPadre = elemento;
    }

    crearH2(padre, texto) {
        let h2 = document.createElement("h2");
        h2.innerText = texto;
        padre.appendChild(h2);
    }

    crearP(padre, texto) {
        let p = document.createElement("p");
        p.innerText = texto;
        padre.appendChild(p);
    }

    crearSeccion(padre, titulo, texto) {
        let seccion = document.createElement("section");
        this.crearH2(seccion, titulo);
        this.crearP(seccion, texto);
        padre.appendChild(seccion);
    }

    crearMain() {
        let main = document.createElement("div");
        this.crearSeccion(
            main,
            "Sección creada con JavaScript",
            "Aquí mostramos contenido agregado dinámicamente sobre videojuegos."
        );
        this.elementoPadre.appendChild(main);
    }
}

function crearDOM() {
    let contenedor = document.getElementById("contenedorDinamico");
    let creadorDOM = new CreadoraDom(contenedor);
    creadorDOM.crearMain();

    console.log("Comenzamos con la creación del DOM");
}

//FUNCIÓN INICIAL
function iniciarPagina() {
    console.log("La página cargó correctamente");
}