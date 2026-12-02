import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Home from './paginas/Home'
import Nosotros from './paginas/Nosotros'
import Publicacion from './paginas/Publicacion'
import Header from './componentes/Header'
import { cargarPublicaciones, guardarPublicaciones, crearPublicacion, borrarConCodigo } from './datos/publicaciones'

function App() {
  const [publicaciones, setPublicaciones] = useState(cargarPublicaciones)
  const [aviso, setAviso] = useState('')

  function actualizar(nuevas) {
    setPublicaciones(nuevas)
    setAviso(guardarPublicaciones(nuevas) ? '' : 'No se pudo guardar en este navegador. Los cambios se conservan solo mientras la página esté abierta.')
  }

  function publicar(datos) {
    const nueva = crearPublicacion(datos, publicaciones)
    actualizar([nueva, ...publicaciones])
    return nueva
  }

  function eliminar(id, codigo) {
    const resultado = borrarConCodigo(publicaciones, id, codigo)
    if (resultado.exito) actualizar(resultado.publicaciones)
    return resultado.exito
  }

  return (
    <BrowserRouter>
      <Header />
      {aviso && <div className="aviso" role="status">{aviso}</div>}
      <Routes>
        <Route path="/" element={<Home publicaciones={publicaciones} eliminar={eliminar} />} />
        <Route path="/Home" element={<Home publicaciones={publicaciones} eliminar={eliminar} />} />
        <Route path="/ObjetosPerdidos" element={<Home publicaciones={publicaciones} eliminar={eliminar} />} />
        <Route path="/Nosotros" element={<Nosotros />} />
        <Route path="/Publicacion" element={<Publicacion publicar={publicar} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="pie"><div className="ancho pie-interior"><span>© 2026 No Manches, Mi Termo</span><span>Valeria, Carlos, Mariano y Ruth</span></div></footer>
    </BrowserRouter>
  )
}
export default App
