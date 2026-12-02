import { useState } from 'react'
import { Link } from 'react-router-dom'
import TarjetaPublicacion from '../componentes/publicacion'
import Modal from '../componentes/Modal'

function Home({ publicaciones, eliminar }) {
  const [modal, setModal] = useState(null)
  const [codigo, setCodigo] = useState('')
  const [error, setError] = useState('')

  function abrirBorrado(publicacion) {
    setCodigo('')
    setError('')
    setModal({ tipo: 'borrar', publicacion })
  }
  function confirmarBorrado(e) {
    e.preventDefault()
    if (!/^\d{6}$/.test(codigo)) {
      setError('Introduce un código de 6 dígitos.')
      return
    }
    if (!eliminar(modal.publicacion.id, codigo)) {
      setError('Código incorrecto. La publicación no se ha borrado.')
      return
    }
    setModal({ tipo: 'exito' })
  }
  function cerrar() { setModal(null); setCodigo(''); setError('') }

  return (
    <main>
      <section className="hero">
        <div className="ancho hero-interior">
          <span className="eyebrow"><span className="punto" /> COMUNIDAD ESCOLAR</span>
          <h1>¿Se te perdió <span>en la escuela?</span></h1>
          <p>Publica lo que perdiste y ayuda a tus compañeros a recuperar sus objetos.</p>
          <Link className="boton boton-azul" to="/Publicacion"><span aria-hidden="true">＋</span> Publicar objeto perdido</Link>
        </div>
      </section>
      <section className="seccion-gris" id="objetos">
        <div className="ancho">
          <div className="seccion-titulo"><div><h2>¿Lo has visto?</h2><p>Objetos reportados por la comunidad escolar.</p></div><span className="contador">{publicaciones.length} {publicaciones.length === 1 ? 'publicación' : 'publicaciones'}</span></div>
          {publicaciones.length ? <div className="rejilla">{publicaciones.map(p => <TarjetaPublicacion key={p.id} publicacion={p} alEncontrar={abrirBorrado} alVerContacto={publicacion => setModal({ tipo: 'contacto', publicacion })} />)}</div> : <div className="vacio"><h3>¡No hay objetos reportados!</h3><p>Cuando se publique un objeto perdido, aparecerá aquí.</p><Link className="boton boton-azul" to="/Publicacion">Crear publicación</Link></div>}
        </div>
      </section>
      {modal?.tipo === 'borrar' && <Modal key="borrar" titulo="Objeto encontrado" cerrar={cerrar}>
        <p>Para borrar el reporte de <strong>{modal.publicacion.nombre}</strong>, introduce el código de 6 dígitos que se proporcionó al publicarlo.</p>
        <form onSubmit={confirmarBorrado}>
          <label className="etiqueta-codigo" htmlFor="codigo-borrado">Código de borrado</label>
          <input id="codigo-borrado" className="entrada-codigo" inputMode="numeric" autoComplete="off" maxLength={6} placeholder="000000" value={codigo} onChange={e => { setCodigo(e.target.value.replace(/\D/g, '')); setError('') }} aria-invalid={!!error} aria-describedby={error ? 'error-codigo' : undefined} autoFocus />
          {error && <p id="error-codigo" className="error" role="alert">{error}</p>}
          <div className="modal-botones"><button className="boton boton-secundario" type="button" onClick={cerrar}>Volver</button><button className="boton boton-azul" type="submit">Borrar publicación →</button></div>
        </form>
      </Modal>}
      {modal?.tipo === 'exito' && <Modal key="exito" titulo="¡Publicación borrada!" cerrar={cerrar}>
        <div className="modal-icono" aria-hidden="true">✓</div><p>Tu reporte ha sido borrado con éxito. ¡Nos alegra mucho que hayas encontrado tu objeto!</p><button className="boton boton-azul" onClick={cerrar}>Volver a la lista</button>
      </Modal>}
      {modal?.tipo === 'contacto' && <Modal key="contacto" titulo="Datos de contacto" cerrar={cerrar}><p>Si encontraste <strong>{modal.publicacion.nombre}</strong>, puedes comunicarte con quien lo reportó:</p><p className="dato-contacto">{modal.publicacion.contacto}</p><button className="boton boton-azul" onClick={cerrar}>Volver a la lista</button></Modal>}
    </main>
  )
}
export default Home
