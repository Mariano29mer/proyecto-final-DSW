// Ilustraciones vectoriales locales: no necesitan descargas ni bibliotecas.
function IconoObjeto({ tipo }) {
  let dibujo
  if (tipo === 'termo-azul' || tipo === 'termo-rojo') {
    dibujo = <><rect x="36" y="22" width="48" height="86" rx="16" fill={tipo === 'termo-rojo' ? '#e75b59' : '#63b8ed'}/><path d="M45 22V11h30v11" fill="#334155"/><path d="M75 13q19-3 12 17" fill="none"/><path d="M44 45h32" strokeOpacity=".32"/><path d="M46 31v64" stroke="#fff" strokeOpacity=".55" strokeWidth="4"/>{tipo === 'termo-azul' && <><circle cx="68" cy="61" r="8" fill="#fff3b5"/><path d="m62 88 6-10 7 10-7 7Z" fill="#fff"/></>}</>
  } else if (tipo === 'mochila') {
    dibujo = <><path d="M48 22V15a12 12 0 0 1 24 0v7" fill="none"/><rect x="28" y="22" width="64" height="83" rx="22" fill="#465364"/><path d="M28 59h64" fill="none"/><rect x="36" y="64" width="48" height="32" rx="8" fill="#637084"/><path d="M44 73h32M45 37h30" stroke="#cbd5e1"/><path d="M76 73v6"/></>
  } else if (tipo === 'llaves') {
    dibujo = <><circle cx="60" cy="27" r="17" fill="none" strokeWidth="6" stroke="#8494a5"/><g transform="rotate(32 75 48)"><circle cx="75" cy="48" r="13" fill="#d8e0e8"/><path d="M70 59v39h10v-8h6v-9h-6V59" fill="#d8e0e8"/></g><g transform="rotate(-32 43 48)"><circle cx="43" cy="48" r="13" fill="#f5c76e"/><path d="M38 59v40h10v-8h7v-9h-7V59" fill="#f5c76e"/></g><circle cx="60" cy="27" r="4" fill="#8494a5" stroke="none"/></>
  } else if (tipo === 'chamarra') {
    dibujo = <><path d="m42 20-20 10-16 63 16 7 13-43v50h50V57l13 43 16-7-16-63-20-10-18 13Z" fill="#b4becb"/><path d="m42 20 18 13 18-13-9-6H51Z" fill="#64748b"/><path d="M60 33v74M40 77l10-8m30 8-10-8"/><path d="M70 43h10v12l-5 4-5-4Z" fill="#f4f7fa"/></>
  } else if (tipo === 'estuche') {
    dibujo = <><g transform="rotate(24 69 40)"><rect x="64" y="9" width="10" height="64" rx="4" fill="#eac064"/><path d="M64 63h10l-5 11Z" fill="#fff1d0"/></g><g transform="rotate(39 87 40)"><rect x="82" y="9" width="10" height="59" rx="4" fill="#e67987"/><path d="M82 57h10"/></g><rect x="13" y="43" width="94" height="54" rx="19" fill="#75b99b"/><path d="M17 58h86M93 58v8"/><path d="M30 68v18" stroke="#bcebd4" strokeWidth="5"/></>
  } else {
    dibujo = <><rect x="22" y="24" width="76" height="76" rx="20" fill="#dbeafe"/><path d="m38 45 22-11 22 11v28L60 86 38 73Z" fill="#91bce9"/><path d="m38 45 22 13 22-13M60 58v28"/></>
  }
  return <svg className="objeto-dibujo" viewBox="0 0 120 120" fill="none" stroke="#263b51" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{dibujo}</svg>
}
export default IconoObjeto
