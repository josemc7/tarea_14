
// Obtener los elementos del HTML
const formulario = document.getElementById("formDestino");
const nombre = document.getElementById("nombre");
const ubicacion = document.getElementById("ubicacion");
const descripcion = document.getElementById("descripcion");
const imagen = document.getElementById("imagen");
const idDestino = document.getElementById("idDestino");

const contenedor = document.getElementById("contenedorDestinos");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

// Obtener destinos guardados
let destinos = JSON.parse(localStorage.getItem("destinos")) || [];


// C - CREATE: Registrar un destino
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const destino = {
        id: idDestino.value || Date.now(),
        nombre: nombre.value,
        ubicacion: ubicacion.value,
        descripcion: descripcion.value,
        imagen: imagen.value
    };

    if (idDestino.value) {

        // Actualizar destino existente
        destinos = destinos.map(function(item) {
            return item.id == idDestino.value ? destino : item;
        });

        alert("Destino actualizado correctamente");

    } else {

        // Registrar nuevo destino
        destinos.push(destino);

        alert("Destino registrado correctamente");
    }

    guardarLocalStorage();
    mostrarDestinos();
    limpiarFormulario();

});


// R - READ: Mostrar los destinos
function mostrarDestinos() {

    contenedor.innerHTML = "";

    if (destinos.length === 0) {
        contenedor.innerHTML = "<p>No hay destinos registrados.</p>";
        return;
    }

    destinos.forEach(function(destino) {

        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        const foto = destino.imagen
            ? destino.imagen
            : "https://placehold.co/600x400?text=Destino";

        const img = document.createElement("img");
        img.src = foto;
        img.alt = destino.nombre;

        img.onerror = function() {
            this.src = "https://placehold.co/600x400?text=Destino";
        };

        const contenido = document.createElement("div");
        contenido.className = "contenido";

        const titulo = document.createElement("h3");
        titulo.textContent = destino.nombre;

        const lugar = document.createElement("p");
        lugar.textContent = "Ubicación: " + destino.ubicacion;

        const detalle = document.createElement("p");
        detalle.textContent = destino.descripcion;

        const acciones = document.createElement("div");
        acciones.className = "acciones";

        const editar = document.createElement("button");
        editar.className = "btn-editar";
        editar.textContent = "Editar";

        editar.addEventListener("click", function() {
            editarDestino(destino.id);
        });

        const eliminar = document.createElement("button");
        eliminar.className = "btn-eliminar";
        eliminar.textContent = "Eliminar";

        eliminar.addEventListener("click", function() {
            eliminarDestino(destino.id);
        });

        acciones.append(editar, eliminar);
        contenido.append(titulo, lugar, detalle, acciones);
        tarjeta.append(img, contenido);

        contenedor.appendChild(tarjeta);

    });

}


// U - UPDATE: Editar un destino
function editarDestino(id) {

    const destino = destinos.find(function(item) {
        return item.id == id;
    });

    if (destino) {

        idDestino.value = destino.id;
        nombre.value = destino.nombre;
        ubicacion.value = destino.ubicacion;
        descripcion.value = destino.descripcion;
        imagen.value = destino.imagen;

        btnGuardar.textContent = "Actualizar destino";
        btnCancelar.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

}


// D - DELETE: Eliminar un destino
function eliminarDestino(id) {

    if (confirm("¿Deseas eliminar este destino?")) {

        destinos = destinos.filter(function(item) {
            return item.id != id;
        });

        guardarLocalStorage();
        mostrarDestinos();

        alert("Destino eliminado correctamente");
    }

}


// Guardar información en Local Storage
function guardarLocalStorage() {

    localStorage.setItem("destinos", JSON.stringify(destinos));

}


// Limpiar formulario
function limpiarFormulario() {

    formulario.reset();
    idDestino.value = "";

    btnGuardar.textContent = "Guardar destino";
    btnCancelar.style.display = "none";

}


// Cancelar edición
btnCancelar.addEventListener("click", function() {

    limpiarFormulario();

});


// Mostrar destinos al iniciar la página
mostrarDestinos();
