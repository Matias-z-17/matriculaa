document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("form-login");
    const mensajeError = document.getElementById("mensaje-error");

    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();

        const usuario = document.getElementById("usuario").value.trim();
        const clave = document.getElementById("clave").value.trim();

        // Puedes cambiar estos valores según tus credenciales deseadas
        const usuarioValido = "Estudiante";
        const claveValida = "12345";

        if (usuario === usuarioValido && clave === claveValida) {
            mensajeError.textContent = "";
            alert("✅ Inicio de sesión exitoso");
            window.location.href = "matricula.html"; // Redirige a tu formulario
        } else {
            mensajeError.textContent = "❌ Usuario o contraseña incorrectos";
        }
    });
});
