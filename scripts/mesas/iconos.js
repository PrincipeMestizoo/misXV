/* Iconografía de línea, en el mismo estilo de la invitación. */
const svg = (contenido) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${contenido}</svg>`;

export const ICONOS = {
  adulto: svg('<circle cx="12" cy="7.5" r="3.8"/><path d="M4.5 21c0-4.4 3.4-7 7.5-7s7.5 2.6 7.5 7"/>'),
  nino: svg('<circle cx="12" cy="11" r="6"/><path d="M12 5c-.4-2 1-3.2 2.6-2.6M9.8 10.5h.01M14.2 10.5h.01M9.8 13.6c1.3 1.1 3.1 1.1 4.4 0M7 21c1.2-1.8 3-2.8 5-2.8s3.8 1 5 2.8"/>'),
  mesa: svg('<circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="3" r="1.6"/><circle cx="12" cy="21" r="1.6"/><circle cx="3" cy="12" r="1.6"/><circle cx="21" cy="12" r="1.6"/><circle cx="5.6" cy="5.6" r="1.6"/><circle cx="18.4" cy="5.6" r="1.6"/><circle cx="5.6" cy="18.4" r="1.6"/><circle cx="18.4" cy="18.4" r="1.6"/>'),
};
