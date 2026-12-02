import IconoObjeto from './IconoObjeto'
import './publicacion.css'

function TarjetaPublicacion({ publicacion, alEncontrar, alVerContacto }) {
  const p = publicacion
  return (
    <article className="tarjeta" id={p.id}>
      <div className="tarjeta-imagen">
        <span className="categoria">{p.categoria}</span>
        {p.foto ? <img src={p.foto} alt={p.nombre} /> : <IconoObjeto tipo={p.icono || (p.categoria === 'Termo' ? 'termo-azul' : '')} />}
      </div>
      <div className="tarjeta-contenido">
        <h3>{p.nombre}</h3>
        <p className="ubicacion"><span aria-hidden="true">⌖</span> {p.ubicacion}</p>
        <p className="descripcion">{p.descripcion}</p>
        <div className="tarjeta-acciones">
          <button className="boton boton-verde" onClick={() => alEncontrar(p)}>✓ ¿Lo encontraste?</button>
          <button className="boton-contacto" onClick={() => alVerContacto(p)}>Ver contacto</button>
        </div>
      </div>
    </article>
  )
}
export default TarjetaPublicacion
