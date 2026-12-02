import { Link } from 'react-router-dom'
import './Nosotros.css'

function Nosotros() {
  const equipo = ['Valeria Delgado Cano', 'Carlos Daniel Hinojosa Concha', 'Mariano Mercado Herrera', 'Ruth Lorelai Navarro Rico']
  return <main><section className="hero"><div className="ancho hero-interior"><span className="eyebrow"><span className="punto"/> NUESTRO PROYECTO</span><h1>Sobre <span>nosotros</span></h1><p>Una comunidad que se ayuda, un objeto a la vez.</p></div></section><section className="seccion-gris"><div className="ancho nosotros"><div className="nosotros-panel"><h2>¿Qué es No Manches, Mi Termo?</h2><p>Un foro escolar donde puedes publicar los objetos que perdiste. Si alguien los encuentra, puede ponerse en contacto contigo. Cuando recuperes tu objeto, puedes borrar la publicación con tu código personal.</p><h3>¿Cómo funciona?</h3><ol><li>Publica un objeto perdido y guarda tu código de borrado.</li><li>Consulta los reportes y contacta a tus compañeros.</li><li>Cuando recuperes tu objeto, elimina tu reporte con el código.</li></ol><Link className="boton boton-azul" to="/ObjetosPerdidos">Explorar el foro →</Link></div><div className="nosotros-panel"><h2>El equipo</h2><div className="equipo">{equipo.map(nombre => <div className="integrante" key={nombre}><span aria-hidden="true">{nombre[0]}</span><strong>{nombre}</strong></div>)}</div></div></div></section></main>
}
export default Nosotros
