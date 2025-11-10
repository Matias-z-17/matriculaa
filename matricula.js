// Contador de matrículas
let contadorMatricula = 1;

// Referencias al DOM
const form = document.getElementById('form-matricula');
const tabla = document.querySelector('#tabla-estudiantes tbody');
const mensajeError = document.getElementById('mensaje-error');
const btnLimpiar = document.getElementById('limpiar');

// Escuchar el evento submit del formulario
form.addEventListener('submit', function (e) {
    e.preventDefault(); // Evita recargar la página

    // Capturar los valores
    const nombre = document.getElementById('nombre').value.trim();
    const cedula = document.getElementById('cedula').value.trim();
    const fecha = document.getElementById('fecha').value;
    const grado = document.getElementById('grado').value;
    const encargado = document.getElementById('encargado').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const seccion = document.querySelector('input[name="seccion"]:checked');

    // Validar campos obligatorios
    if (!nombre || !cedula || !encargado || !telefono || !seccion) {
        mostrarError('⚠️ Por favor, complete todos los campos obligatorios.');
        return;
    }

    // Validar teléfono simple (solo números y mínimo 8 dígitos)
    const regexTelefono = /^[0-9]{8,}$/;
    if (!regexTelefono.test(telefono)) {
        mostrarError('📞 El teléfono debe tener al menos 8 dígitos numéricos.');
        return;
    }

    mensajeError.textContent = '';

    // Crear una nueva fila en la tabla
    const fila = document.createElement('tr');
    fila.innerHTML = `
    <td>${contadorMatricula++}</td>
    <td>${nombre}</td>
    <td>${cedula}</td>
    <td>${fecha || '-'}</td>
    <td>${grado}</td>
    <td>${encargado}</td>
    <td>${telefono}</td>
    <td>${correo || '-'}</td>
    <td>${seccion.value}</td>
  `;

    tabla.appendChild(fila);

    // Pequeña animación al agregar
    fila.style.backgroundColor = '#d4f8d4';
    setTimeout(() => (fila.style.backgroundColor = ''), 800);

    // Limpiar el formulario
    form.reset();
    mensajeError.textContent = '';
});

// Escuchar el botón "Limpiar"
btnLimpiar.addEventListener('click', function () {
    form.reset(); // Limpia todos los campos del formulario
    mensajeError.textContent = ''; // Borra el mensaje de error

    // También deselecciona las secciones (por si el navegador no lo hace)
    const radios = document.querySelectorAll('input[name="seccion"]');
    radios.forEach(radio => radio.checked = false);
});

// Función para mostrar errores con estilo
function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.style.animation = 'parpadeo 0.5s';
    setTimeout(() => (mensajeError.style.animation = ''), 500);
}

// Animación de parpadeo del mensaje
const estiloAnimacion = document.createElement('style');
estiloAnimacion.innerHTML = `
@keyframes parpadeo {
  0% { opacity: 1; }
  50% { opacity: 0.3; }
  100% { opacity: 1; }
}`;
document.head.appendChild(estiloAnimacion);