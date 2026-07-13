document.addEventListener("DOMContentLoaded", () => {
    // Pregunta al usuario si desea ingresar al sitio
    const entrar = confirm("¿Desea ingresar al sitio?");

    if (entrar) {
        // Solicita el nombre del usuario
        let nombre = prompt("Por favor, ingrese su nombre:");

        if (!nombre || nombre.trim() === "") {
            // Si no ingresa nombre, muestra alerta y redirige al sitio de la UNA
            alert("No ingresó su nombre. Será redirigido al sitio de la UNA.");
            window.location.href = "https://www.una.edu.ar/";
        } else {
            // Si ingresa nombre, crea un párrafo de bienvenida personalizado
            const saludo = document.createElement("p");
            saludo.textContent = `¡Bienvenido/a, ${nombre}!`;
            // Aplica estilos al mensaje
            saludo.style.fontWeight = "bold";
            saludo.style.fontSize = "1.5rem";
            saludo.style.textAlign = "center";
            saludo.style.marginTop = "20px";

            // Inserta el mensaje al inicio del contenedor principal
            document.querySelector(".contenedor").prepend(saludo);
        }
    } else {
        // Si no quiere ingresar, alerta y redirige
        alert("Gracias, será redirigido al sitio de la UNA.");
        window.location.href = "https://www.una.edu.ar/";
    }
});
