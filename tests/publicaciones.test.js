import { test } from 'node:test'
import assert from 'node:assert/strict'
import { publicacionesIniciales, crearPublicacion, borrarConCodigo, cargarPublicaciones, guardarPublicaciones, CLAVE_STORAGE } from '../src/datos/publicaciones.js'

const datos = { nombre: 'Termo de prueba', categoria: 'Termo', ubicacion: 'Patio', descripcion: 'Azul', contacto: 'Ejemplo', foto: '' }

test('hay seis publicaciones iniciales con códigos distintos y de seis dígitos', () => {
  assert.equal(publicacionesIniciales.length, 6)
  assert.equal(new Set(publicacionesIniciales.map(p => p.codigo)).size, 6)
  assert.ok(publicacionesIniciales.every(p => /^\d{6}$/.test(p.codigo)))
})
test('un código incorrecto no borra nada', () => {
  const resultado = borrarConCodigo(publicacionesIniciales, 'demo-1', '999999')
  assert.equal(resultado.exito, false)
  assert.equal(resultado.publicaciones.length, 6)
})
test('el código de otro objeto no permite eliminar la publicación elegida', () => {
  const resultado = borrarConCodigo(publicacionesIniciales, 'demo-1', '234567')
  assert.equal(resultado.exito, false)
  assert.equal(resultado.publicaciones.length, 6)
})
test('el código correcto solo elimina el objeto seleccionado', () => {
  const resultado = borrarConCodigo(publicacionesIniciales, 'demo-1', '123456')
  assert.equal(resultado.exito, true)
  assert.equal(resultado.publicaciones.length, 5)
  assert.ok(!resultado.publicaciones.some(p => p.id === 'demo-1'))
  assert.ok(resultado.publicaciones.some(p => p.id === 'demo-2'))
  assert.equal(publicacionesIniciales.length, 6)
})
test('un reporte nuevo tiene código propio y puede borrarse con él', () => {
  const nueva = crearPublicacion(datos, publicacionesIniciales)
  assert.match(nueva.codigo, /^\d{6}$/)
  assert.ok(!publicacionesIniciales.some(p => p.codigo === nueva.codigo || p.id === nueva.id))
  const lista = [nueva, ...publicacionesIniciales]
  assert.equal(borrarConCodigo(lista, nueva.id, '123456').exito, false)
  assert.deepEqual(borrarConCodigo(lista, nueva.id, nueva.codigo).publicaciones, publicacionesIniciales)
})
test('código incompleto, vacío o identificador inexistente no borran nada', () => {
  for (const codigo of ['', '12345', '1234567', 'abcdef']) assert.equal(borrarConCodigo(publicacionesIniciales, 'demo-1', codigo).exito, false)
  assert.equal(borrarConCodigo(publicacionesIniciales, 'no-existe', '123456').exito, false)
})
test('guardar y cargar conserva las publicaciones y también una lista vacía', () => {
  const almacen = new Map()
  globalThis.localStorage = { getItem: k => almacen.get(k) ?? null, setItem: (k, v) => almacen.set(k, v) }
  assert.deepEqual(cargarPublicaciones(), publicacionesIniciales)
  const nueva = crearPublicacion(datos, publicacionesIniciales)
  assert.equal(guardarPublicaciones([nueva]), true)
  assert.deepEqual(cargarPublicaciones(), [nueva])
  assert.equal(guardarPublicaciones([]), true)
  assert.deepEqual(cargarPublicaciones(), [])
  almacen.set(CLAVE_STORAGE, 'dato inválido')
  assert.deepEqual(cargarPublicaciones(), publicacionesIniciales)
  delete globalThis.localStorage
})
test('si el almacenamiento no está disponible, no se interrumpe el foro', () => {
  globalThis.localStorage = { getItem: () => { throw Error('bloqueado') }, setItem: () => { throw Error('sin espacio') } }
  assert.deepEqual(cargarPublicaciones(), publicacionesIniciales)
  assert.equal(guardarPublicaciones([]), false)
  delete globalThis.localStorage
})
