import './paginas.js'
import { api } from './api.js'
import { obtenerDepositos, obtenerNotificaciones, obtenerReportes, obtenerUsuarios } from './datos.js'
import { puedeEntrar } from './permisos.js'
import { obtenerUsuario } from './sesion.js'
import { normalizar } from './utilidades.js'

const mensaje = document.getElementById('mensaje-resumen')
const estadisticas = document.getElementById('estadisticas')

// Quita las tarjetas de los módulos que el rol no puede ver
for (const tarjeta of document.querySelectorAll('.modulos a')) {
    const pagina = tarjeta.getAttribute('href').replace('.html', '')
    if (!puedeEntrar(pagina, obtenerUsuario().role)) tarjeta.remove()
}

// Pregunta al API quién es el usuario, enviando el token
async function cargarSaludo() {
    const yo = await api.get('/api/auth/yo')
    document.getElementById('saludo-nombre').textContent = yo.name.split(' ')[0]
}

// Cada rol solo puede pedir algunos datos: lo que la API niega se muestra como "—"
function ponerNumero(id, resultado, calcular) {
    const texto = resultado.status === 'fulfilled' ? calcular(resultado.value) : '—'
    document.getElementById(id).textContent = texto
}

async function cargarResumen() {
    const [usuarios, reportes, depositos, notificaciones] = await Promise.allSettled([
        obtenerUsuarios(),
        obtenerReportes(),
        obtenerDepositos(),
        obtenerNotificaciones(),
    ])

    ponerNumero('total-usuarios', usuarios, (lista) => lista.length)
    ponerNumero('reportes-pendientes', reportes, (lista) =>
        lista.filter((reporte) => normalizar(reporte.estado) === 'pendiente').length,
    )
    ponerNumero('total-depositos', depositos, (lista) => lista.length)
    ponerNumero('depositos-bajos', depositos, (lista) =>
        lista.filter((deposito) => deposito.nivel_actual_litros / deposito.capacidad_litros < 0.2).length,
    )
    ponerNumero('alertas-sin-leer', notificaciones, (lista) =>
        lista.filter((alerta) => normalizar(alerta.estado) === 'no leida').length,
    )

    mensaje.hidden = true
    estadisticas.hidden = false
}

cargarSaludo().catch((error) => {
    console.error('Error al validar la sesión:', error)
    document.getElementById('saludo-nombre').textContent = obtenerUsuario().name.split(' ')[0]
})

cargarResumen().catch((error) => {
    console.error('Error al cargar el resumen:', error)
    mensaje.textContent = 'No se pudo cargar el resumen.'
})