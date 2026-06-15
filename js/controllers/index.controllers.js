//Arreglo donde se trán guardado las tareas
let tareas = [];

//Refrencias a elementos de DOM
//Apuntamos a los elementos del HTML para poder manipularlos desde JavaScript
const txtTarea = document.getElementById("txtTarea");
const prioridad = document.getElementById("prioridad");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");
//Llamamos la funcion agregar tareas cada vez que se aga click en el boton
btnAgregar.addEventListener("click", agregarTarea);

function agregarTarea() {
    const nombreTarea = txtTarea.value.trim();
    const prioridadTaea = prioridad.value;
    if (nombreTarea == "" || prioridadTaea == "") {
        Swal.fire({
            icon: "warning",
            title: "Campos incompletos",
            text: "Debes escribir una tarea y seleccionar una prioridad.",
            confirmButtonText: 'Aceptar'
        });
        return;
    }

    const tarea = {
        nombre: nombreTarea,
        prioridad: prioridadTaea,
    };

    tareas.push(tarea);
    mostrarTarea();
    limpiarFormulario();

    Swal.fire({
        icon: "success",
        title: "Tarea agregada",
        text: "La tarea se agregó correctamente.",
        confirmButtonText: "Aceptar"
    });
}

function mostrarTarea() {
    listaTareas.innerHTML = "";

    tareas.forEach(function (tarea, index) {
        listaTareas.innerHTML += `
        <article class="bg-light rounded-3 p-3 d-flex justify-content-between align-items-center">
            <div>
                <h5 class="mb-1">${tarea.nombre}</h5>
                 <p class="mb-0 text-muted">${tarea.prioridad}</p>
             </div>
             <div>
            <button class="btn bn-danger btn-sm" onclick="eliminarTarea${index}">
                Eliminar
            </button>
             </div>
        </article>` ;
    });
}

function eliminarTarea(index){
    tareas.splice(index,1);
    mostrarTarea();
    Swal.fire({
        icon: "success",
        title: "Tarea eliminada",
        text: "La tarea se eliminó correctamente.",
        confirmButtonText: "Aceptar"
    });
}
function limpiarFormulario(){
    txtTarea.value="";
    prioridad.value="";
    txtTarea.focus();
}