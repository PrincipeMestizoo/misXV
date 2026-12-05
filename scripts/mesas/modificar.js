/* Construcción y actualización del DOM. No decide qué mostrar: solo lo pinta. */
import { ICONOS } from './iconos.js';

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function icono(nombre, clase = 'icono') {
  const el = crear('span', clase);
  el.innerHTML = ICONOS[nombre]; // marcado fijo, nunca datos
  return el;
}

const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const iniciales = (nombre) => nombre.split(' ').slice(0, 2).map((p) => p[0]).join('');
const tipo = ({ esNino }) => (esNino ? 'nino' : 'adulto');

/** "8 adultos · 2 niños" */
function resumen(personas) {
  const ninos = personas.filter((p) => p.esNino).length;
  const partes = [plural(personas.length - ninos, 'adulto', 'adultos')];
  if (ninos) partes.push(plural(ninos, 'niño', 'niños'));
  return partes.join(' · ');
}

function tarjeta({ mesa, coincidencias }, orden) {
  const enlace = crear('a', 'mesa-card');
  enlace.href = `#mesa-${mesa.numero}`;
  enlace.style.setProperty('--i', orden);

  const numero = crear('span', 'mesa-card__nombre', 'Mesa ');
  numero.append(crear('strong', '', mesa.numero));
  enlace.append(icono('mesa', 'mesa-card__icono'), numero, crear('span', 'mesa-card__resumen', resumen(mesa.personas)));

  if (coincidencias.length) {
    const [primera, ...resto] = coincidencias;
    const extra = resto.length ? ` y ${resto.length} más` : '';
    enlace.append(crear('span', 'mesa-card__match', primera.nombre + extra));
  }

  const item = crear('li');
  item.append(enlace);
  return item;
}

export function pintarTarjetas(contenedor, resultados) {
  contenedor.replaceChildren(...resultados.map(tarjeta));
}

export function pintarPaginador(contenedor, { actual, total }, alElegir) {
  // Los botones se reutilizan para no perder el foco al cambiar de página
  if (contenedor.children.length !== total) {
    contenedor.replaceChildren(
      ...Array.from({ length: total }, (_, i) => {
        const boton = crear('button', 'paginador__num', i + 1);
        boton.type = 'button';
        boton.setAttribute('aria-label', `Página ${i + 1}`);
        return boton;
      }),
    );
  }
  [...contenedor.children].forEach((boton, i) => {
    boton.onclick = () => alElegir(i + 1);
    if (i + 1 === actual) boton.setAttribute('aria-current', 'page');
    else boton.removeAttribute('aria-current');
  });
}

function asiento(persona, i, puestos, destacada) {
  const el = crear('li', 'asiento');
  el.style.setProperty('--angulo', `${(360 / puestos) * i - 90}deg`);
  el.style.setProperty('--i', i);

  if (!persona) {
    el.classList.add('asiento--libre');
    return el;
  }
  el.classList.toggle('asiento--nino', persona.esNino);
  el.classList.toggle('is-destacado', destacada);
  el.title = persona.nombre;
  el.dataset.puesto = i;
  el.append(icono(tipo(persona)), crear('span', 'asiento__iniciales', iniciales(persona.nombre)));
  return el;
}

function fila(persona, i, destacada) {
  const el = crear('li', 'persona');
  el.style.setProperty('--i', i);
  el.dataset.puesto = i;
  el.classList.toggle('persona--nino', persona.esNino);
  el.classList.toggle('is-destacado', destacada);

  const texto = crear('span', 'persona__nombre', persona.nombre);
  if (persona.esNino) texto.append(crear('small', 'persona__etiqueta', 'Niño/a'));
  el.append(icono(tipo(persona), 'persona__icono'), texto);
  return el;
}

/**
 * @param vista  { titulo, resumen, asientos, lista }
 * @param destacados  nombres que coinciden con la búsqueda
 */
export function pintarMesa(vista, mesa, destacados, puestos) {
  const total = Math.max(puestos, mesa.personas.length);
  const esDestacada = (p) => Boolean(p) && destacados.includes(p.nombre);

  vista.titulo.textContent = `Mesa ${mesa.numero}`;
  vista.numero.textContent = mesa.numero;
  vista.resumen.textContent = resumen(mesa.personas);
  vista.asientos.replaceChildren(
    ...Array.from({ length: total }, (_, i) => {
      const persona = mesa.personas[i];
      return asiento(persona, i, total, esDestacada(persona));
    }),
  );
  vista.lista.replaceChildren(...mesa.personas.map((p, i) => fila(p, i, esDestacada(p))));
}
