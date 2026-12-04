// Funciones de la API para depósitos y usuarios, y los botones de editar y eliminar de sus pantallas.
import { api } from './api.js'
import { obtenerUsuario as usuarioDeLaSesion } from './sesion.js'
import { enlace } from './utilidades.js'

// Regresa null si la API contesta 404 (la pantalla muestra "no encontrado")
async function unoOnull(ruta) {
    try {
        return await api.get(ruta)
    } catch (error) {
        if (error.status === 404 || /no existe/i.test(error.message)) return null
        throw error
    }
}

// ---------- Catálogos que usan los formularios ----------

// Solo los nombres, para el <select> de colonias
export async function obtenerColonias() {
    const colonias = await api.get('/api/colonias')
    return colonias.map((colonia) => colonia.nombre_colonia)
}
export const obtenerFuentes = () => api.get('/api/fuentes')
export const obtenerRoles = () => api.get('/api/roles')

// ---------- Depósitos ----------

export const obtenerDepositos = () => api.get('/api/depositos')
export const obtenerDeposito = (id) => unoOnull(`/api/depositos/${id}`)
export const crearDeposito = (datos) => api.post('/api/depositos', datos)
export const actualizarDeposito = (id, datos) => api.put(`/api/depositos/${id}`, datos)
export const eliminarDeposito = (id) => api.delete(`/api/depositos/${id}`)

// ---------- Usuarios ----------

export const obtenerUsuarios = () => api.get('/api/usuarios')
export const obtenerUsuario = (id) => unoOnull(`/api/usuarios/${id}`)
export const crearUsuario = (datos) => api.post('/api/usuarios', datos)
export const actualizarUsuario = (id, datos) => api.put(`/api/usuarios/${id}`, datos)
export const eliminarUsuario = (id) => api.delete(`/api/usuarios/${id}`)

// ---------- Permisos de los botones (la API también los valida) ----------

export const puedeEditar = () => ['admin', 'tecnico'].includes(usuarioDeLaSesion().role)
export const puedeEliminar = () => usuarioDeLaSesion().role === 'admin'

// Botón rojo que pide confirmación antes de borrar. alConfirmar hace la petición y recarga.
export function botonEliminar(pregunta, alConfirmar) {
    const boton = document.createElement('button')
    boton.type = 'button'
    boton.className = 'btn-eliminar'
    boton.textContent = 'Eliminar'
    boton.addEventListener('click', async () => {
        if (!window.confirm(pregunta)) return
        try {
            await alConfirmar()
        } catch (error) {
            window.alert(error.message)
        }
    })
    return boton
}

// Enlaces "Ver" y "Editar" y botón "Eliminar" de una fila, según el rol de la sesión
export function accionesFila(hrefVer, hrefEditar, alEliminar) {
    const caja = document.createElement('span')
    caja.append(enlace('Ver', hrefVer))
    if (puedeEditar()) caja.append(' ', enlace('Editar', hrefEditar))
    if (alEliminar && puedeEliminar()) caja.append(' ', alEliminar)
    return caja
}
