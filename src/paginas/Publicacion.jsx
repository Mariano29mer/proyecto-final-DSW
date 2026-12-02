import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Modal from '../componentes/Modal'
import { categorias } from '../datos/publicaciones'
import './publicacion.css'

const formularioVacio = { nombre: '', categoria: '', ubicacion: '', descripcion: '', contacto: '', foto: '' }

function Publicacion({ publicar }) {
  const [datos, setDatos] = useState(formularioVacio)
  const [nueva, setNueva] = useState(null)
  const [errorFoto, setErrorFoto] = useState('')
  const [leyendo, setLeyendo] = useState(false)
  const [error, setError] = useState('')
  const inputFoto = useRef(null)
  const lectura = useRef(0)
  const navigate = useNavigate()

  function cambiar(e) { setDatos(actual => ({ ...actual, [e.target.name]: e.target.value })); setError('') }
  function quitarFoto() {
    lectura.current++
    setDatos(actual => ({ ...actual, foto: '' }))
    setErrorFoto(''); setLeyendo(false)
    if (inputFoto.current) inputFoto.current.value = ''
  }
  function cargarFoto(e) {
    const archivo = e.target.files?.[0]
    if (!archivo) return
    const id = ++lectura.current
    setErrorFoto(''); setLeyendo(false)
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(archivo.type) || archivo.size > 2 * 1024 * 1024) {
      setErrorFoto('Selecciona una imagen JPG, PNG, WEBP o GIF de hasta 2 MB.'); e.target.value = ''; return
    }
    setLeyendo(true)
    const lector = new FileReader()
    lector.onload = () => {
      if (id !== lectura.current) return
      setDatos(actual => ({ ...actual, foto: String(lector.result) })); setLeyendo(false)
    }
    lector.onerror = () => { if (id === lectura.current) { setErrorFoto('No se pudo leer la imagen.'); setLeyendo(false) } }
    lector.readAsDataURL(archivo)
  }
  function enviarFormulario(e) {
    e.preventDefault()
    if (leyendo || nueva) return
    const limpios = Object.fromEntries(Object.entries(datos).map(([clave, valor]) => [clave, valor.trim()]))
    if (['nombre', 'categoria', 'ubicacion', 'descripcion', 'contacto'].some(campo => !limpios[campo])) {
      setError('Completa todos los campos obligatorios.'); return
    }
    setNueva(publicar(limpios))
    setDatos(formularioVacio); quitarFoto(); setError('')
  }
  function cerrarVentana() { setNueva(null) }

  return (
    <main>
      <section className="hero hero-formulario"><div className="ancho hero-interior"><Link className="regresar" to="/ObjetosPerdidos">← Volver a los objetos</Link><h1>Reportar objeto <span>perdido</span></h1><p>Ayúdanos a encontrarlo llenando este formulario.</p></div></section>
      <section className="seccion-gris formulario-fondo">
        <div className="formulario">
          <form className="campos" onSubmit={enviarFormulario}>
            <div className="form-intro"><h2>Información del objeto</h2><span>* Campos obligatorios</span></div>
            <div className="campo"><label htmlFor="nombre">Nombre del objeto *</label><input id="nombre" name="nombre" value={datos.nombre} onChange={cambiar} placeholder="Ej. Termo, mochila, llaves…" maxLength={70} required /></div>
            <div className="campo"><label htmlFor="categoria">Categoría *</label><select id="categoria" name="categoria" value={datos.categoria} onChange={cambiar} required><option value="">Selecciona una categoría</option>{categorias.map(c => <option key={c}>{c}</option>)}</select></div>
            <div className="campo"><label htmlFor="ubicacion">Ubicación en la escuela *</label><small>¿Dónde lo perdiste?</small><input id="ubicacion" name="ubicacion" value={datos.ubicacion} onChange={cambiar} placeholder="Ej. Biblioteca, salón 402" maxLength={100} required /></div>
            <div className="campo descripcion-campo"><label htmlFor="descripcion">Descripción detallada *</label><small>Color, marca o características particulares.</small><textarea id="descripcion" name="descripcion" value={datos.descripcion} onChange={cambiar} placeholder="Describe cómo es tu objeto…" rows={4} maxLength={500} required /></div>
            <div className="campo foto-campo"><label htmlFor="foto">Adjuntar foto <span className="opcional">(opcional)</span></label><label className="subir-foto" htmlFor="foto">{datos.foto ? <img src={datos.foto} alt="Vista previa del objeto" /> : <><svg viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 10h6l3-4h6l3 4h6v17H4z" strokeLinejoin="round"/><circle cx="16" cy="18" r="5"/></svg><strong>{leyendo ? 'Cargando imagen…' : 'Subir imagen'}</strong><small>JPG, PNG, WEBP o GIF · Hasta 2 MB</small></>}</label><input className="input-foto" ref={inputFoto} id="foto" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={cargarFoto} />{datos.foto && <button type="button" className="boton-contacto" onClick={quitarFoto}>Quitar foto</button>}{errorFoto && <p className="error" role="alert">{errorFoto}</p>}</div>
            <div className="campo contacto-campo"><label htmlFor="contacto">Datos de contacto *</label><small>Correo escolar o medio de contacto.</small><input id="contacto" name="contacto" value={datos.contacto} onChange={cambiar} placeholder="Ej. alumno@colegio.edu" maxLength={120} required /><small>Se mostrarán a quien pulse «Ver contacto».</small></div>
            {error && <p className="error formulario-error" role="alert">{error}</p>}
            <div className="form-acciones"><Link className="boton boton-secundario" to="/ObjetosPerdidos">Cancelar</Link><button className="boton boton-azul" type="submit" disabled={leyendo}>Publicar en el foro ＋</button></div>
          </form>
        </div>
      </section>
      {nueva && <Modal titulo="¡Publicación creada con éxito!" cerrar={cerrarVentana}><div className="modal-icono" aria-hidden="true">✓</div><p>Tu reporte ha sido publicado en el foro.</p><div className="codigo"><span>CÓDIGO DE BORRADO</span><strong>{nueva.codigo}</strong></div><p>Guarda este código en un lugar seguro. Lo necesitarás para borrar tu publicación cuando recuperes el objeto.</p><div className="modal-botones"><button className="boton boton-secundario" onClick={cerrarVentana}>Cerrar ventana</button><button className="boton boton-azul" onClick={() => navigate('/ObjetosPerdidos')}>Ver publicación →</button></div></Modal>}
    </main>
  )
}
export default Publicacion
