/**
 * GENERATOR.JS - OPTIMIZADO CON ALGORITMO DE DISPONIBILIDAD Y EXPORTACIÓN COLOR
 */
const motorGenerador = {

    crearHorario: function(diasDisponibles, prioridadOpcional) {
        let horarioFinal = [];
        const p = (prioridadOpcional || "").toLowerCase();

        // 1. Filtrar materias por los días seleccionados por el usuario
        const materiasPosibles = materiasData.filter(m => 
            diasDisponibles.includes(m.dia)
        );

        // 2. AGREGAR PRIORIDAD (Música, Plástica, Escritura)
        if (p !== "ninguna" && p !== "") {
            const opcionalElegida = materiasPosibles.find(m => {
                const nombre = m.nombre.toLowerCase();
                if (p === "música") return nombre.includes("música");
                if (p === "plástica") return nombre.includes("plástica");
                if (p === "escritura") return nombre.includes("escritura") || nombre.includes("lectura");
                return false;
            });

            if (opcionalElegida) {
                horarioFinal.push(opcionalElegida);
            }
        }

        // 3. AGREGAR OBLIGATORIAS INTELIGENTEMENTE
        const nombresObligatorias = [...new Set(
            materiasPosibles
                .filter(m => !m.esOpcional)
                .map(m => m.nombre)
        )];

        const materiasOrdenadasPorDificultad = nombresObligatorias.map(nombre => {
            return {
                nombre: nombre,
                comisiones: materiasPosibles.filter(m => m.nombre === nombre)
            };
        }).sort((a, b) => a.comisiones.length - b.comisiones.length);

        materiasOrdenadasPorDificultad.forEach(item => {
            for (let comision of item.comisiones) {
                if (!this.hayConflicto(comision, horarioFinal)) {
                    horarioFinal.push(comision);
                    break; 
                }
            }
        });

        return horarioFinal;
    },

    hayConflicto: function(nuevaMateria, horarioActual) {
        if (!nuevaMateria || !horarioActual) return false;
        
        return horarioActual.some(m => {
            if (nuevaMateria.dia !== m.dia) return false;

            const inicioNueva = this.aMinutos(nuevaMateria.inicio);
            const finNueva = this.aMinutos(nuevaMateria.fin);
            const inicioExistente = this.aMinutos(m.inicio);
            const finExistente = this.aMinutos(m.fin);

            return (inicioNueva < finExistente && finNueva > inicioExistente);
        });
    },

    aMinutos: function(horaStr) {
        if (!horaStr) return 0;
        const limpia = horaStr.toString().trim().replace(/[,.]/g, ':');
        const partes = limpia.split(':');
        const hh = parseInt(partes[0], 10) || 0;
        const mm = parseInt(partes[1], 10) || 0;
        return (hh * 60) + mm;
    },

    /**
     * NUEVA FUNCIÓN: Descarga el PDF con FOTO y COLOR
     */
    descargarPDF: function() {
        // Identificamos el contenedor (Vista Previa o Lista)
        const elemento = document.querySelector('.content-area');
        if (!elemento) return;

        // 1. Activamos el modo exportación (despierta los estilos de color en el CSS)
        document.body.classList.add('pdf-export-mode');

        // 2. Configuramos la captura (Clave para la foto de Esteban)
        const opciones = {
            margin: 10,
            filename: 'Horario-Esteban-Quinteros.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2, 
                useCORS: true,      // Permite cargar imágenes
                allowTaint: false,  // Evita que el lienzo se "ensucie" y bloquee la descarga
                letterRendering: true,
                backgroundColor: "#ffffff" // Asegura fondo blanco
            },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
        };

        // 3. Ejecutamos la librería html2pdf
        html2pdf().set(opciones).from(elemento).save().then(() => {
            // 4. Al terminar, volvemos a la normalidad
            document.body.classList.remove('pdf-export-mode');
        }).catch(err => {
            console.error("Error generando PDF:", err);
            document.body.classList.remove('pdf-export-mode');
        });
    }
};