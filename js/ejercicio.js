document.addEventListener("DOMContentLoaded", () => {
    // Inputs y botones del formulario
    const cantidadObrasInput = document.getElementById("cantidadObras");
    const btnIngresarObras = document.getElementById("btnIngresarObras");
    const obrasContainer = document.getElementById("obrasContainer");
    const tiempoTransferenciaInput = document.getElementById("tiempoTransferencia");
    const costoAlmacenamientoInput = document.getElementById("costoAlmacenamiento");
    const btnCalcular = document.getElementById("btnCalcular");
    const btnReiniciar = document.getElementById("btnReiniciar");
    const resultadosDiv = document.getElementById("resultados");

    let obras = [];
    let cantidadObras = 0;

    // Evento para crear los campos de ingreso de obras
    btnIngresarObras.addEventListener("click", () => {
        cantidadObras = parseInt(cantidadObrasInput.value);
        if (isNaN(cantidadObras) || cantidadObras < 3) {
            alert("Debe ingresar un número válido de obras (3 o más).");
            return;
        }
        obrasContainer.innerHTML = "";
        // Genera un bloque de inputs para cada obra
        for (let i = 0; i < cantidadObras; i++) {
            const div = document.createElement("div");
            div.innerHTML = `
                <h4>Obra ${i + 1}</h4>
                <label>Nombre:</label>
                <input type="text" class="nombreObra" required>
                <label>Duración (min, ≥1):</label>
                <input type="number" class="duracionObra" min="1" required>
                <label>Peso archivo (MB, ≥4):</label>
                <input type="number" class="pesoObra" min="4" required>
            `;
            obrasContainer.appendChild(div);
        }
        // Habilita inputs de tiempo y costo
        tiempoTransferenciaInput.disabled = false;
        costoAlmacenamientoInput.disabled = false;
        btnCalcular.disabled = false;
        btnIngresarObras.disabled = true;
        cantidadObrasInput.disabled = true;
    });

    // Evento para calcular resultados
    btnCalcular.addEventListener("click", () => {
        obras = [];
        const nombres = document.querySelectorAll(".nombreObra");
        const duraciones = document.querySelectorAll(".duracionObra");
        const pesos = document.querySelectorAll(".pesoObra");

        for (let i = 0; i < cantidadObras; i++) {
            const nombre = nombres[i].value.trim();
            const duracion = parseFloat(duraciones[i].value);
            const peso = parseFloat(pesos[i].value);
            // Validación de cada dato
            if (!nombre || duracion < 1 || peso < 4) {
                alert("Complete todos los datos correctamente.");
                return;
            }
            obras.push({ nombre, duracion, peso });
        }

        // Validación de tiempo de transferencia y costo
        const tiempoPorMB = parseFloat(tiempoTransferenciaInput.value);
        const costoPorMB = parseFloat(costoAlmacenamientoInput.value);
        if (tiempoPorMB < 10 || costoPorMB < 15) {
            alert("Ingrese valores válidos para tiempo de transferencia y costo.");
            return;
        }

        // Cálculos
        const duracionTotal = obras.reduce((acc, o) => acc + o.duracion, 0);
        const pesoPromedio = obras.reduce((acc, o) => acc + o.peso, 0) / obras.length;
        const obraMin = obras.reduce((prev, curr) => prev.duracion < curr.duracion ? prev : curr);
        const tiempoTransferencia = obraMin.peso * tiempoPorMB;
        const meses = Math.floor(540000 / (obras.reduce((acc, o) => acc + o.peso, 0) * costoPorMB));

        // Mostrar resultados
        resultadosDiv.innerHTML = `
            <p>Duración total de todas las obras: ${duracionTotal} min</p>
            <p>Peso promedio de archivos: ${pesoPromedio.toFixed(2)} MB</p>
            <p>Obra de menor duración: ${obraMin.nombre}</p>
            <p>Tiempo de transferencia: <span style="color:${tiempoTransferencia<1000?'green':'red'}">${tiempoTransferencia} ms</span></p>
            <p>Meses que se puede mantener el repositorio: ${meses}</p>
        `;
    });

    // Botón para reiniciar toda la página
    btnReiniciar.addEventListener("click", () => {
        location.reload();
    });
});
