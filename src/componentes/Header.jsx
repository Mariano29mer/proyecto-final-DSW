import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="encabezado">
      <div className="ancho barra">
        <Link className="marca" to="/" aria-label="No Manches, Mi Termo — Inicio">
          <span className="marca-icono" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><rect x="10" y="8" width="12" height="20" rx="5" stroke="currentColor" strokeWidth="2.4"/><path d="M12 8V4h8v4M10 15h12M22 5h3v5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/><path d="m14 20 2 2 3-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          <span>No Manches, <strong>Mi Termo</strong><small>FORO ESCOLAR</small></span>
        </Link>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/ObjetosPerdidos">Objetos Perdidos</NavLink>
          <NavLink to="/Nosotros">Sobre Nosotros</NavLink>
        </nav>
      </div>
    </header>
  )
}
export default Header
