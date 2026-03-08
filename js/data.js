/**
 * DATA.JS
 * Base de datos estructurada de materias, horarios y docentes.
 */

const materiasData = [
    // --- OBLIGATORIAS ---
    {
        id: 1,
        nombre: "Pedagogía",
        comision: "A",
        dia: "Lunes",
        inicio: "16:30",
        fin: "20:30",
        docente: "Gustavo Verde",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 2,
        nombre: "Pedagogía",
        comision: "B",
        dia: "Miércoles",
        inicio: "18:30",
        fin: "22:40",
        docente: "Martin Caldo",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 3,
        nombre: "Psicología educacional",
        comision: "A",
        dia: "Viernes",
        inicio: "18:30",
        fin: "20:30",
        docente: "Analia Maiorana",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 4,
        nombre: "Psicología educacional",
        comision: "B",
        dia: "Viernes",
        inicio: "20:40",
        fin: "22:40",
        docente: "Analia Maiorana",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 5,
        nombre: "Didáctica general y perspectivas curriculares",
        comision: "Única",
        dia: "Jueves",
        inicio: "18:30",
        fin: "22:40",
        docente: "M. Fernanda De La Mota",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 6,
        nombre: "Instituciones educativas",
        comision: "B",
        dia: "Lunes",
        inicio: "16:30",
        fin: "18:30",
        docente: "Gabriel Brener",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 7,
        nombre: "Instituciones educativas",
        comision: "A",
        dia: "Miércoles",
        inicio: "18:30",
        fin: "20:30",
        docente: "Gabriel Brener",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 8,
        nombre: "Instituciones educativas",
        comision: "D",
        dia: "Jueves",
        inicio: "18:30",
        fin: "20:30",
        docente: "Manuela Dalesio / Valeria Heres",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 9,
        nombre: "Instituciones educativas",
        comision: "C",
        dia: "Viernes",
        inicio: "18:30",
        fin: "20:30",
        docente: "Lucia Sucari",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 10,
        nombre: "Lectura, escritura y oralidad",
        comision: "Martes",
        dia: "Martes",
        inicio: "20:40",
        fin: "22:40",
        docente: "Valeria Stefani",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 11,
        nombre: "Lectura, escritura y oralidad",
        comision: "Jueves",
        dia: "Jueves",
        inicio: "16:30",
        fin: "18:30",
        docente: "Valeria Stefani",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 12,
        nombre: "Desarrollo del lenguaje",
        comision: "Cecilia",
        dia: "Jueves",
        inicio: "18:30",
        fin: "22:40",
        docente: "Cecilia Valerio",
        esOpcional: false,
        categoria: "Obligatoria"
    },
    {
        id: 13,
        nombre: "Desarrollo del lenguaje",
        comision: "Deborah",
        dia: "Miércoles",
        inicio: "18:30",
        fin: "22:30",
        docente: "Deborah Tellas",
        esOpcional: false,
        categoria: "Obligatoria"
    },

    // --- OPCIONALES (L.A.E.) ---
    {
        id: 101,
        nombre: "L.A.E. I – Plástica",
        comision: "A",
        dia: "Lunes",
        inicio: "16:30",
        fin: "18:30",
        docente: "Nilda Rosemberg",
        esOpcional: true,
        categoria: "Plástica"
    },
    {
        id: 102,
        nombre: "L.A.E. I – Plástica",
        comision: "B",
        dia: "Lunes",
        inicio: "18:30",
        fin: "20:30",
        docente: "Nilda Rosemberg",
        esOpcional: true,
        categoria: "Plástica"
    },
    {
        id: 103,
        nombre: "L.A.E. I – Plástica",
        comision: "C",
        dia: "Viernes",
        inicio: "18:30",
        fin: "20:30",
        docente: "Lucía García",
        esOpcional: true,
        categoria: "Plástica"
    },
    {
        id: 104,
        nombre: "L.A.E. II – Música",
        comision: "A",
        dia: "Martes",
        inicio: "18:30",
        fin: "20:30",
        docente: "Guillermo Novelli",
        esOpcional: true,
        categoria: "Música"
    },
    {
        id: 105,
        nombre: "L.A.E. II – Música",
        comision: "B",
        dia: "Martes",
        inicio: "20:40",
        fin: "22:40",
        docente: "Guillermo Novelli",
        esOpcional: true,
        categoria: "Música"
    },
    {
        id: 106,
        nombre: "L.A.E. II – Música",
        comision: "C",
        dia: "Martes",
        inicio: "16:30",
        fin: "18:30",
        docente: "Guillermo Novelli",
        esOpcional: true,
        categoria: "Música"
    },
    {
        id: 107,
        nombre: "L.A.E. III – Escritura",
        comision: "A",
        dia: "Martes",
        inicio: "18:30",
        fin: "20:30",
        docente: "Valeria Stefani",
        esOpcional: true,
        categoria: "Escritura"
    }
];

/**
 * FUNCIONES AUXILIARES PARA FILTROS
 */

// Retorna un array con los nombres únicos de todas las materias disponibles
function obtenerNombresMateriasUnicos() {
    const nombres = materiasData.map(m => m.nombre);
    return [...new Set(nombres)].sort();
}

// Retorna los días en los que se dicta una materia específica
function obtenerDiasDeMateria(nombreMateria) {
    return materiasData
        .filter(m => m.nombre === nombreMateria)
        .map(m => m.dia);
}