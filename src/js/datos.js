// Todas las llamadas a la API. Las pantallas solo importan funciones de aquí.
import { api } from './api.js'

// Regresa null si la API contesta 404 (la pantalla muestra "no encontrado")
async function unoOnull(ruta) {
    try {
        return await api.get(ruta)
    } catch (error) {
        if (error.status === 404) return null
        throw error
    }
}

// ---------- Catálogos ----------

// Solo los nombres, para los <select> de los formularios
export async function obtenerColonias() {
    const colonias = await api.get('/api/colonias')
    return colonias.map((colonia) => colonia.nombre_colonia)
}
export const obtenerCatalogoColonias = () => api.get('/api/colonias')
export const obtenerViviendas = () => api.get('/api/viviendas')
export const obtenerFuentes = () => api.get('/api/fuentes')
export const obtenerCategorias = () => api.get('/api/categorias')
export const obtenerRoles = () => api.get('/api/roles')
export const obtenerCiudadanos = () => api.get('/api/ciudadanos')
export const obtenerRedes = () => api.get('/api/redes')
export const obtenerTuberias = () => api.get('/api/tuberias')

// ---------- Seguimiento ----------

export const obtenerTecnicos = () => api.get('/api/tecnicos')
export const obtenerAsignaciones = () => api.get('/api/asignaciones')
export const obtenerMantenimientos = () => api.get('/api/mantenimientos')
export const obtenerNotificaciones = () => api.get('/api/notificaciones')

// ---------- Reportes ----------

export const obtenerReportes = () => api.get('/api/reportes')
export const obtenerReporte = (id) => unoOnull(`/api/reportes/${id}`)
export const crearReporte = (datos) => api.post('/api/reportes', datos)
export const actualizarReporte = (id, datos) => api.put(`/api/reportes/${id}`, datos)
export const eliminarReporte = (id) => api.delete(`/api/reportes/${id}`)

// ---------- Depósitos (crear, editar y eliminar están en admin.js) ----------

export const obtenerDepositos = () => api.get('/api/depositos')
export const obtenerDeposito = (id) => unoOnull(`/api/depositos/${id}`)

// ---------- Usuarios (crear, editar y eliminar están en admin.js) ----------

export const obtenerUsuarios = () => api.get('/api/usuarios')
export const obtenerUsuario = (id) => unoOnull(`/api/usuarios/${id}`)