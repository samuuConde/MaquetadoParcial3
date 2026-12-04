import './paginas.js'
import {
    actualizarReporte,
    crearReporte,
    obtenerCategorias,
    obtenerReporte,
    obtenerViviendas,
} from './datos.js'
import { puedeHacer } from './permisos.js'
import { obtenerUsuario } from './sesion.js'
import { guardarYVolver, idDeLaDireccion, mostrarErrores, valor } from './utilidades.js'

const idParam = idDeLaDireccion()
const esEdicion = idParam !== null
const formulario = document.getElementById('form-reporte')
const titulo = document.getElementById('titulo-form')
const mensajeForm = document.getElementById('mensaje-form')
const puedeEditar = puedeHacer('editar', obtenerUsuario().role)
const CAMPOS = [
    'titulo',
    'descripcion',
    'id_categoria',
    'id_vivienda',
    'ubicacion',
    'fecha_reporte',
    'nivel_prioridad',
]

// Un ciudadano solo crea reportes: no edita ni elige el estado
if (esEdicion && !puedeEditar) location.replace('reportes.html')
if (!puedeEditar) {
    document.getElementById('estado').hidden = true
    document.getElementById('etiqueta-estado').hidden = true
}

function validar() {
    const errores = {}

    if (valor('titulo').length < 5) {
        errores.titulo = 'Escribe al menos 5 caracteres.'
    }
    if (valor('descripcion').length < 10) {
        errores.descripcion = 'Describe el problema con al menos 10 caracteres.'
    }
    if (valor('id_categoria') === '') {
        errores.id_categoria = 'Selecciona una categoría.'
    }
    if (valor('id_vivienda') === '') {
        errores.id_vivienda = 'Selecciona la vivienda.'
    }
    if (valor('ubicacion') === '') {
        errores.ubicacion = 'Escribe la ubicación.'
    }
    if (valor('fecha_reporte') === '') {
        errores.fecha_reporte = 'Selecciona la fecha.'
    }
    if (valor('nivel_prioridad') === '') {
        errores.nivel_prioridad = 'Selecciona la prioridad.'
    }

    return mostrarErrores(CAMPOS, errores)
}

function llenarSelect(idSelect, filas, textoDe) {
    const select = document.getElementById(idSelect)
    for (const fila of filas) {
        const opcion = document.createElement('option')
        opcion.value = fila.id
        opcion.textContent = textoDe(fila)
        select.append(opcion)
    }
}

async function cargarEdicion() {
    const reporte = await obtenerReporte(Number(idParam))

    if (!reporte) {
        formulario.hidden = true
        titulo.textContent = 'Reporte no encontrado'
        return
    }

    titulo.textContent = 'Editar reporte'
    for (const campo of ['titulo', 'descripcion', 'ubicacion', 'fecha_reporte', 'estado']) {
        const elemento = document.getElementById(campo)
        if (elemento) elemento.value = reporte[campo] ?? ''
    }
    document.getElementById('nivel_prioridad').value = reporte.nivel_prioridad ?? ''
    document.getElementById('id_categoria').value = reporte.id_categoria
    document.getElementById('id_vivienda').value = reporte.viviendas[0]?.id ?? ''
}

// Los nombres de los campos son los que espera la API
function datosDelFormulario() {
    const archivo = document.getElementById('fotografia').files[0]
    const datos = {
        titulo: valor('titulo'),
        descripcion: valor('descripcion'),
        id_categoria: Number(valor('id_categoria')),
        id_vivienda: Number(valor('id_vivienda')),
        ubicacion: valor('ubicacion'),
        fecha_reporte: valor('fecha_reporte'),
        nivel_prioridad: valor('nivel_prioridad'),
        fotografia: archivo ? archivo.name : null,
    }
    if (puedeEditar) datos.estado = valor('estado')
    return datos
}

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault()
    mensajeForm.textContent = ''

    if (!validar()) return

    try {
        const datos = datosDelFormulario()
        if (esEdicion) await actualizarReporte(Number(idParam), datos)
        else await crearReporte(datos)
        guardarYVolver(mensajeForm, 'Reporte guardado correctamente.', 'reportes.html')
    } catch (error) {
        mensajeForm.textContent = error.message
    }
})

async function iniciar() {
    // Los catálogos se cargan primero para poder seleccionar el valor del registro al editar
    const [categorias, viviendas] = await Promise.all([obtenerCategorias(), obtenerViviendas()])
    llenarSelect('id_categoria', categorias, (categoria) => categoria.nombre_categoria)
    llenarSelect('id_vivienda', viviendas, (vivienda) => `${vivienda.direccion} (${vivienda.colonia})`)
    if (esEdicion) await cargarEdicion()
}

iniciar().catch((error) => {
    console.error('Error al cargar el reporte:', error)
    mensajeForm.textContent = error.message
})