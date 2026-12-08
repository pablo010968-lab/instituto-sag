// Funciones de Biblioteca

function mostrarCartillas() {
    let opciones = document.getElementById("opciones-cartillas");

    if (opciones.style.display === "block") {
        opciones.style.display = "none";
    } else {
        opciones.style.display = "block";
    }
}

// FUNCIONES LISTA CARTILLAS

function mostrarLista(id) {
    let opciones = document.getElementById(id);

    if (opciones.style.display === "block") {
        opciones.style.display = "none";
    } else {
        opciones.style.display = "block";
    }
}