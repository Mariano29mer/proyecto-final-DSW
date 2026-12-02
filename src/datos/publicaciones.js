export const publicacionesIniciales = [
  { id: 'demo-1', nombre: 'Termo Azul', categoria: 'Termo', ubicacion: 'Canchas', descripcion: 'Termo de agua azul con calcomanías, olvidado en las canchas.', icono: 'termo-azul', codigo: '123456' },
  { id: 'demo-2', nombre: 'Mochila Negra', categoria: 'Mochila', ubicacion: 'Salón 402', descripcion: 'Mochila negra marca Jansport, olvidada en el salón 402.', icono: 'mochila', codigo: '234567' },
  { id: 'demo-3', nombre: 'Llaves con Llavero', categoria: 'Accesorios', ubicacion: 'Cafetería', descripcion: 'Llavero con varias llaves y un peluche de Mario Bros.', icono: 'llaves', codigo: '345678' },
  { id: 'demo-4', nombre: 'Chamarra de la Escuela', categoria: 'Ropa', ubicacion: 'Biblioteca', descripcion: 'Chamarra gris escolar con logo, olvidada en la biblioteca.', icono: 'chamarra', codigo: '456789' },
  { id: 'demo-5', nombre: 'Estuche de Lápices', categoria: 'Útiles escolares', ubicacion: 'Salón de clases', descripcion: 'Estuche verde con muchos marcadores y lápices.', icono: 'estuche', codigo: '567890' },
  { id: 'demo-6', nombre: 'Termo Rojo', categoria: 'Termo', ubicacion: 'Entrada principal', descripcion: 'Termo de metal rojo, perdido cerca de la entrada principal.', icono: 'termo-rojo', codigo: '678901' },
].map(p => ({ ...p, contacto: 'Consultar en objetos perdidos (ejemplo)', foto: '' }))

export const categorias = ['Termo', 'Mochila', 'Accesorios', 'Cuaderno / libro', 'Útiles escolares', 'Ropa', 'Electrónica', 'Otro']
export const CLAVE_STORAGE = 'no-manches-mi-termo-v1'

export function cargarPublicaciones() {
  try {
    const texto = localStorage.getItem(CLAVE_STORAGE)
    if (texto !== null) {
      const datos = JSON.parse(texto)
      if (Array.isArray(datos)) return datos
    }
  } catch { /* El foro puede funcionar sin almacenamiento local. */ }
  return publicacionesIniciales
}

export function guardarPublicaciones(publicaciones) {
  try {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(publicaciones))
    return true
  } catch { return false }
}

// Genera un código de seis dígitos distinto de los códigos actualmente usados.
export function generarCodigo(publicaciones) {
  const usados = new Set(publicaciones.map(p => p.codigo))
  let codigo
  do {
    codigo = String(Math.floor(100000 + Math.random() * 900000))
  } while (usados.has(codigo))
  return codigo
}

export function crearPublicacion(datos, publicaciones) {
  return {
    ...datos,
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    codigo: generarCodigo(publicaciones),
  }
}

export function borrarConCodigo(publicaciones, id, codigo) {
  const encontrada = publicaciones.find(p => p.id === id)
  if (!encontrada || !/^\d{6}$/.test(codigo) || encontrada.codigo !== codigo) {
    return { exito: false, publicaciones }
  }
  return { exito: true, publicaciones: publicaciones.filter(p => p.id !== id) }
}
