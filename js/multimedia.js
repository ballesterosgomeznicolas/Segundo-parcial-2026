document.addEventListener("DOMContentLoaded", () => {

    // Botones y elementos existentes
    const btnToggleFoto = document.getElementById("btnToggleFoto");
    const foto = document.getElementById("fotoMultimedia");

    const btnDato = document.getElementById("btnDatoCurioso");
    const dato = document.getElementById("datoCurioso");

    // Elementos de la galería
    const contenedorGaleria = document.getElementById("contenedorGaleria");
    const btnCambiarDiseño = document.getElementById("btnCambiarDiseño");

    // Array con datos curiosos sobre Laurie Anderson
    const datosCuriosos = [
        "Laurie Anderson fue una de las primeras artistas en combinar performance, música experimental y tecnología.",
        "Su tema O Superman se convirtió en un éxito inesperado en 1981.",
        "Diseñó su propio violín eléctrico que permitía tocar sonidos digitales.",
        "Ha colaborado con artistas como Lou Reed.",
        "En 2002 fue nombrada la primera artista residente de la NASA.",
        "Su instalación Chalkroom recibió el premio a mejor experiencia inmersiva.",
        "Utiliza su propia voz alterada digitalmente.",
        "Ha creado instalaciones multimedia que combinan texto, imagen y sonido.",
        "Su obra cruza límites entre arte, ciencia, política y poesía.",
        "Sigue siendo una figura activa en el arte digital y experimenta con nuevas tecnologías."
    ];

    // Array con las obras de Laurie Anderson
    const obras = [
    {
        nombre: "Strange Angels",
        anio: 1989,
        imagen: "img/strange-angels.jpg"
    },
    {
        nombre: "Big Science",
        anio: 1982,
        imagen: "img/big-science.jpg"
    },
    {
        nombre: "Life On A String",
        anio: 2001,
        imagen: "img/life-on-a-string.jpg"
    },
    {
        nombre: "Bright Red",
        anio: 1994,
        imagen: "img/bright-red.jpg"
    },
    {
        nombre: "Heart Of A Dog",
        anio: 2015,
        imagen: "img/heart-of-a-dog.jpg"
    }
    ];

    // Generar la galería de obras
    for (let i = 0; i < obras.length; i++) {

        const tarjeta = document.createElement("article");
        tarjeta.className = "obra";

        const imagen = document.createElement("img");
        imagen.src = obras[i].imagen;
        imagen.alt = obras[i].nombre;

        const titulo = document.createElement("h3");
        titulo.textContent = obras[i].nombre;

        const anio = document.createElement("p");
        anio.textContent = "Año: " + obras[i].anio;

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(anio);

        contenedorGaleria.appendChild(tarjeta);
    }

    // Variable para controlar el tamaño de la galería
    let galeriaPequena = false;

    // Cambiar el tamaño de la galería
    btnCambiarDiseño.addEventListener("click", () => {

        const tarjetas = document.querySelectorAll(".obra");

        if (galeriaPequena == false) {

            for (let i = 0; i < tarjetas.length; i++) {
                tarjetas[i].style.width = "18%";
            }

            galeriaPequena = true;

        } else {

            for (let i = 0; i < tarjetas.length; i++) {
                tarjetas[i].style.width = "30%";
            }

            galeriaPequena = false;
        }

    });

    // Evento para ocultar o mostrar la foto
    btnToggleFoto.addEventListener("click", () => {

        if (foto.style.display == "none") {
            foto.style.display = "block";
        } else {
            foto.style.display = "none";
        }

    });

    // Evento para mostrar un dato curioso al azar
    btnDato.addEventListener("click", () => {

        const indice = Math.floor(Math.random() * datosCuriosos.length);
        dato.textContent = datosCuriosos[indice];

    });

});