import { useEffect, useRef } from 'react'
import './Modal.css'

function Modal({ titulo, children, cerrar }) {
  const dialogo = useRef(null)
  useEffect(() => {
    const nodo = dialogo.current
    nodo.showModal()
    return () => { if (nodo.open) nodo.close() }
  }, [])
  return (
    <dialog ref={dialogo} className="modal-caja" aria-labelledby="titulo-modal" onCancel={e => { e.preventDefault(); cerrar() }}>
      <button type="button" className="modal-cerrar" onClick={cerrar} aria-label="Cerrar ventana">×</button>
      <h2 id="titulo-modal">{titulo}</h2>
      {children}
    </dialog>
  )
}
export default Modal
