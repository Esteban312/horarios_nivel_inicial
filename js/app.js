// --- VARIABLES GLOBALES ---
let usuarioNombre = "";
let fotoPerfil = null;
let materiasSeleccionadas = [];
let diasVisibles = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
let materiasNombresVisibles = obtenerNombresMateriasUnicos(); 

// --- 1. PERSISTENCIA ---
function guardarEnStorage() {
    const data = {
        nombre: usuarioNombre,
        foto: fotoPerfil,
        materias: materiasSeleccionadas,
        dias: diasVisibles,
        materiasFiltro: materiasNombresVisibles
    };
    localStorage.setItem('horario_estudiante_v1', JSON.stringify(data));
}

function cargarDeStorage() {
    const guardado = localStorage.getItem('horario_estudiante_v1');
    if (guardado) {
        const d = JSON.parse(guardado);
        usuarioNombre = d.nombre;
        fotoPerfil = d.foto;
        materiasSeleccionadas = d.materias;
        diasVisibles = d.dias || ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
        materiasNombresVisibles = d.materiasFiltro || obtenerNombresMateriasUnicos();
        
        if (usuarioNombre) {
            document.getElementById('display-name').innerText = usuarioNombre;
            if (fotoPerfil) {
                const navAvatar = document.getElementById('nav-avatar');
                if(navAvatar) navAvatar.style.backgroundImage = `url(${fotoPerfil})`;
                const initials = document.getElementById('initials');
                if(initials) initials.style.display = 'none';
            }
            lanzarApp();
        }
    }
}

function reiniciarTodo() {
    if(confirm("¿Estás seguro? Se borrarán todos tus datos.")) {
        localStorage.removeItem('horario_estudiante_v1');
        location.reload();
    }
}

window.onload = cargarDeStorage;

// --- 2. CONFIGURACIÓN INICIAL ---
document.getElementById('nombre-completo').addEventListener('input', (e) => {
    const nombre = e.target.value.trim();
    const initials = document.getElementById('initials');
    if (!nombre) { if(initials) initials.innerText = "?"; return; }
    if(initials) initials.innerText = nombre.split(" ").map(n => n[0]).join("").toUpperCase().substring(0,2);
});

document.getElementById('foto-perfil').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            fotoPerfil = ev.target.result;
            document.getElementById('avatar-preview').style.backgroundImage = `url(${fotoPerfil})`;
            document.getElementById('nav-avatar').style.backgroundImage = `url(${fotoPerfil})`;
            const initials = document.getElementById('initials');
            if(initials) initials.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});

function mostrarConfiguracionManual() {
    document.getElementById('panel-manual').classList.toggle('hidden');
}

function obtenerDatosUsuario() {
    usuarioNombre = document.getElementById('nombre-completo').value;
    if (!usuarioNombre) { alert("Por favor, ingresa tu nombre."); return false; }
    return true;
}

function generarAutomatico() {
    if(!obtenerDatosUsuario()) return;
    const radioPrioridad = document.querySelector('input[name="opt-auto"]:checked');
    const prioridad = radioPrioridad ? radioPrioridad.value : "Ninguna";
    
    diasVisibles = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
    materiasNombresVisibles = obtenerNombresMateriasUnicos();

    const sugerencia = motorGenerador.crearHorario(diasVisibles, prioridad);
    if (sugerencia.length === 0) return alert("No se encontraron materias.");

    materiasSeleccionadas = sugerencia;
    lanzarApp();
    guardarEnStorage();
}

function generarManual() {
    if(!obtenerDatosUsuario()) return;
    const checks = document.querySelectorAll('.day-check input:checked');
    diasVisibles = Array.from(checks).map(cb => cb.value);
    if (diasVisibles.length === 0) return alert("Selecciona al menos un día.");
    materiasSeleccionadas = []; 
    lanzarApp();
    guardarEnStorage();
}

function lanzarApp() {
    document.getElementById('pantalla-inicio').classList.add('hidden');
    document.getElementById('pantalla-app').classList.remove('hidden');
    document.getElementById('display-name').innerText = usuarioNombre;
    renderizarSidebar();
    renderizarSidebarMaterias();
    actualizarVistas();
    switchView('cal');
}

// --- 3. LOGICA Y FILTROS ---
function cambiarFiltroDia() {
    const checks = document.querySelectorAll('#sidebar-days-toggle input:checked');
    diasVisibles = Array.from(checks).map(c => c.value);
    actualizarVistas();
    guardarEnStorage();
}

function cambiarFiltroMateria() {
    const checks = document.querySelectorAll('#sidebar-subjects-toggle input:checked');
    materiasNombresVisibles = Array.from(checks).map(c => c.value);
    actualizarVistas();
    guardarEnStorage();
}

function toggleTodosLosDias(checked) {
    diasVisibles = checked ? ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"] : [];
    renderizarSidebar();
    actualizarVistas();
    guardarEnStorage();
}

function toggleTodasLasMaterias(checked) {
    materiasNombresVisibles = checked ? obtenerNombresMateriasUnicos() : [];
    renderizarSidebarMaterias();
    actualizarVistas();
    guardarEnStorage();
}

function toggleMateria(id) {
    const mat = materiasData.find(m => m.id === id);
    const index = materiasSeleccionadas.findIndex(s => s.id === id);
    if (index > -1) {
        materiasSeleccionadas.splice(index, 1);
    } else {
        if (materiasSeleccionadas.find(s => s.nombre === mat.nombre)) return alert("Ya elegiste esta materia.");
        const choque = materiasSeleccionadas.find(s => s.dia === mat.dia && motorGenerador.hayConflicto(mat, [s]));
        if (choque) return alert(`Choca con ${choque.nombre}`);
        materiasSeleccionadas.push(mat);
    }
    actualizarVistas();
    guardarEnStorage();
}

// --- 4. RENDERIZADO ---
function actualizarVistas() {
    renderizarLista();
    renderizarVistaPrevia();
    calcularHorasTotales();
}

function renderizarLista() {
    const tbody = document.getElementById('lista-materias-body');
    const filtradas = materiasData.filter(m => diasVisibles.includes(m.dia) && materiasNombresVisibles.includes(m.nombre));
    tbody.innerHTML = filtradas.map(m => {
        const seleccionada = materiasSeleccionadas.some(s => s.id === m.id);
        return `
            <tr class="${getClaseColorMateria(m.nombre)}">
                <td><strong>${m.nombre}</strong><br><small>${m.comision}</small></td>
                <td>${m.dia}<br><small>${m.inicio} - ${m.fin}</small></td>
                <td>${m.docente}</td>
                <td><span class="badge ${m.esOpcional ? 'badge-opc':'badge-obli'}">${m.esOpcional ? 'OPCIONAL':'OBLI'}</span></td>
                <td><button class="${seleccionada ? 'btn-remove':'btn-add'}" onclick="toggleMateria(${m.id})">${seleccionada ? 'Quitar':'Elegir'}</button></td>
            </tr>
        `;
    }).join('');
}

function renderizarVistaPrevia() {
    const grid = document.getElementById('cards-body');
    let html = "";
    ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"].forEach(dia => {
        if (!diasVisibles.includes(dia)) return;
        const mats = materiasSeleccionadas.filter(m => m.dia === dia && materiasNombresVisibles.includes(m.nombre)).sort((a,b) => a.inicio.localeCompare(b.inicio));
        if (mats.length === 0) return;
        html += `<div class="day-column"><h4>${dia}</h4>`;
        mats.forEach(m => {
            html += `
                <div class="mini-card ${getClaseColorMateria(m.nombre)}">
                    <button class="delete-btn-card" onclick="toggleMateria(${m.id})">×</button>
                    <span class="mc-time">${m.inicio} - ${m.fin}</span>
                    <div class="mc-title">${m.nombre}</div>
                    <div class="mc-prof">${m.docente}</div>
                </div>`;
        });
        html += `</div>`;
    });
    grid.innerHTML = html || "Sin materias seleccionadas.";
}

function renderizarSidebar() {
    document.getElementById('sidebar-days-toggle').innerHTML = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"].map(d => `
        <label><input type="checkbox" value="${d}" ${diasVisibles.includes(d)?'checked':''} onchange="cambiarFiltroDia()"> ${d}</label>
    `).join('');
}

function renderizarSidebarMaterias() {
    document.getElementById('sidebar-subjects-toggle').innerHTML = obtenerNombresMateriasUnicos().map(m => `
        <label><input type="checkbox" value="${m}" ${materiasNombresVisibles.includes(m)?'checked':''} onchange="cambiarFiltroMateria()"> ${m}</label>
    `).join('');
}

function getClaseColorMateria(nombre) {
    const n = nombre.toLowerCase();
    if(n.includes("pedagogía")) return "mat-pedagogia";
    if(n.includes("psicología")) return "mat-psicologia";
    if(n.includes("didáctica")) return "mat-didactica";
    if(n.includes("instituciones")) return "mat-instituciones";
    if(n.includes("escritura") || n.includes("lectura")) return "mat-escritura";
    if(n.includes("plástica")) return "mat-plastica";
    if(n.includes("música")) return "mat-musica";
    return "";
}

function switchView(view) {
    const isCal = view === 'cal';
    document.getElementById('view-list').classList.toggle('hidden', isCal);
    document.getElementById('view-calendar').classList.toggle('hidden', !isCal);
    document.getElementById('tab-list').classList.toggle('active', !isCal);
    document.getElementById('tab-cal').classList.toggle('active', isCal);
}

function calcularHorasTotales() {
    let total = 0;
    materiasSeleccionadas.forEach(m => {
        const [h1, m1] = m.inicio.split(':').map(Number);
        const [h2, m2] = m.fin.split(':').map(Number);
        total += (h2*60 + m2) - (h1*60 + m1);
    });
    document.getElementById('total-horas').innerText = `${Math.floor(total/60)}:${(total%60).toString().padStart(2,'0')} hs semanales`;
}

// --- EXPORTACIÓN PDF (REFORMADO Y CORREGIDO) ---
function exportarAgenda() {
    switchView('cal'); // Aseguramos estar en vista calendario
    const elemento = document.getElementById('view-calendar');
    const headerPdf = document.getElementById('pdf-header');
    
    // Forzamos visibilidad total para captura
    elemento.classList.add('pdf-export-mode'); 
    headerPdf.classList.remove('hidden');
    document.getElementById('pdf-student-name').innerText = `Alumno/a: ${usuarioNombre}`;
    document.getElementById('pdf-hours').innerText = `Carga horaria: ${document.getElementById('total-horas').innerText}`;

    // Capturamos el avatar actual
    const avatarImg = fotoPerfil;

    const opt = {
        margin: [10, 10, 10, 10],
        filename: `Horario_${usuarioNombre.replace(/\s+/g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 1.0 },
        html2canvas: { 
            scale: 2, 
            useCORS: true,
            backgroundColor: '#ffffff',
            logging: false,
            width: 1100, // Forzamos ancho de escritorio para evitar que se corte por el viewport mobile
            onclone: (clonedDoc) => {
                // Ajustes en el documento clonado para asegurar que la foto aparezca
                const clonedCalendar = clonedDoc.getElementById('view-calendar');
                clonedCalendar.style.opacity = "1";
                clonedCalendar.style.display = "block";
                
                // Si hay foto, la inyectamos manualmente en el clon para asegurar renderizado
                if (avatarImg) {
                    const clonedAvatar = clonedDoc.querySelector('.pdf-header .user-circle') || clonedDoc.getElementById('nav-avatar');
                    if (clonedAvatar) {
                        clonedAvatar.style.backgroundImage = `url(${avatarImg})`;
                        clonedAvatar.style.display = "block";
                    }
                }
            }
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    // Pequeño delay para que el DOM se asiente
    setTimeout(() => {
        html2pdf().set(opt).from(elemento).save().then(() => {
            headerPdf.classList.add('hidden');
            elemento.classList.remove('pdf-export-mode');
        }).catch(err => {
            console.error("Error generando PDF:", err);
            elemento.classList.remove('pdf-export-mode');
        });
    }, 500);
}