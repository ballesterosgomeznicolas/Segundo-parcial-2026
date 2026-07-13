document.addEventListener("DOMContentLoaded", () => {
    const btnToggleFoto = document.getElementById("btnToggleFoto"); // Botón para ocultar/mostrar foto
    const foto = document.getElementById("fotoMultimedia"); // Foto a mostrar/ocultar
    const btnDato = document.getElementById("btnDatoCurioso"); // Botón para mostrar dato curioso
    const dato = document.getElementById("datoCurioso"); // Elemento donde se mostrará el dato

    // Array con datos curiosos sobre Laurie Anderson
    const datosCuriosos = [
        "Laurie Anderson fue una de las primeras artistas en combinar performance, música experimental y tecnología...",
        "Su tema O Superman se convirtió en un éxito inesperado en 1981...",
        "Diseñó su propio violín eléctrico que permitía tocar sonidos digitales...",
        "Ha colaborado con artistas como Lou Reed...",
        "En 2002 fue nombrada la primera artista residente de la NASA...",
        "Su instalación Chalkroom recibió el premio a mejor experiencia inmersiva...",
        "Utiliza su propia voz alterada digitalmente...",
        "Ha creado instalaciones multimedia que combinan texto, imagen y sonido...",
        "Su obra cruza límites entre arte, ciencia, política y poesía...",
        "Sigue siendo una figura activa en el arte digital y experimenta con IA..."
    ];

    // Evento para ocultar o mostrar la foto
    btnToggleFoto.addEventListener("click", () => {
        foto.style.display = foto.style.display === "none" ? "block" : "none";
    });

    // Evento para mostrar un dato curioso aleatorio
    btnDato.addEventListener("click", () => {
        const indice = Math.floor(Math.random() * datosCuriosos.length);
        dato.textContent = datosCuriosos[indice];
    });
});
