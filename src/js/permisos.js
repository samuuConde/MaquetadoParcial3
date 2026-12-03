// La llave es el nombre del archivo sin .html (usuarios.html -> usuarios).
// Las páginas que no aparecen son para cualquier usuario con sesión.
export const permisos = {
    usuarios: ['admin'],
    usuario: ['admin'],
    'usuario-form': ['admin'],
    'deposito-form': ['admin', 'tecnico'],
    tecnicos: ['admin'],
    ciudadanos: ['admin'],
    infraestructura: ['admin', 'tecnico'],
    notificaciones: ['admin', 'tecnico'],
}

// Qué rol puede hacer cada acción (los botones se ocultan; la API también lo valida)
export const acciones = {
    editar: ['admin', 'tecnico'],
    eliminar: ['admin'],
}

export function puedeEntrar(pagina, rol) {
    const roles = permisos[pagina]
    return !roles || roles.includes(rol)
}

export function puedeHacer(accion, rol) {
    return acciones[accion]?.includes(rol) ?? false
}