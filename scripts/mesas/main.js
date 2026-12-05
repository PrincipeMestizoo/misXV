/* Punto de entrada: conecta datos, consultas, vista y eventos. */
import { MESAS } from './datos.js';
import { crearConsulta } from './consultar.js';
import { paginar } from './paginar.js';
import { pintarTarjetas, pintarPaginador, pintarMesa } from './modificar.js';
import { enlazarAsientos } from './interactuar.js';

const POR_PAGINA = 6;   // 3 × 2 en pantallas anchas
const PUESTOS = 10;     // sillas por mesa

const $ = (id) => document.getElementById(id);
const consulta = crearConsulta(MESAS);
const estado = { texto: '', pagina: 1 };

const buscador = $('buscador');
const invitacion = $('invitacion');
const consultaRaiz = $('consulta');
const secciones = { buscar: $('buscar'), mesa: $('mesa') };
const vistaMesa = {
  titulo: $('mesaTitulo'),
  numero: $('mesaNumero'),
  resumen: $('mesaResumen'),
  asientos: $('mesaAsientos'),
  lista: $('mesaLista'),
};

function actualizarResultados() {
  const resultados = consulta.buscarPorNombre(estado.texto);
  const pagina = paginar(resultados, estado.pagina, POR_PAGINA);
  estado.pagina = pagina.actual;

  pintarTarjetas($('tarjetas'), pagina.elementos);
  pintarPaginador($('paginas'), pagina, irAPagina);

  $('anterior').disabled = pagina.actual === 1;
  $('siguiente').disabled = pagina.actual === pagina.total;
  $('paginador').hidden = pagina.total === 1;
  $('vacio').hidden = resultados.length > 0;
  $('limpiar').hidden = !estado.texto;
  $('estado').textContent = estado.texto
    ? `${resultados.length} ${resultados.length === 1 ? 'mesa encontrada' : 'mesas encontradas'}`
    : '';
}

function irAPagina(numero) {
  estado.pagina = numero;
  actualizarResultados();
}

function buscar(texto) {
  estado.texto = texto.trim();
  estado.pagina = 1;
  actualizarResultados();
}

/*
 * La dirección define la vista: #site (búsqueda), #mesa-3 (detalle) u otra
 * (invitación). Todo ocurre en la misma página, así la música no se corta.
 */
function navegar({ enfocar = true } = {}) {
  const numero = Number(/^#mesa-(\d+)$/.exec(location.hash)?.[1]);
  const mesa = consulta.obtener(numero);

  if (mesa) {
    const [resultado] = consulta.buscarPorNombre(estado.texto).filter((r) => r.mesa.numero === numero);
    const destacados = resultado?.coincidencias.map((p) => p.nombre) ?? [];
    pintarMesa(vistaMesa, mesa, destacados, PUESTOS);
  }

  const enConsulta = Boolean(mesa) || location.hash === '#site';
  const veniaDeConsulta = !consultaRaiz.hidden;
  invitacion.hidden = enConsulta;
  consultaRaiz.hidden = !enConsulta;
  secciones.buscar.hidden = Boolean(mesa);
  secciones.mesa.hidden = !mesa;

  if (enConsulta) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (enfocar) (mesa ? vistaMesa.titulo : $('buscarTitulo')).focus({ preventScroll: true });
  } else if (veniaDeConsulta) {
    $('tu-mesa').scrollIntoView({ behavior: 'instant' });
  }
}

buscador.addEventListener('input', () => buscar(buscador.value));
$('formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  buscador.blur(); // oculta el teclado en el móvil
});
$('limpiar').addEventListener('click', () => {
  buscador.value = '';
  buscar('');
  buscador.focus();
});
$('anterior').addEventListener('click', () => irAPagina(estado.pagina - 1));
$('siguiente').addEventListener('click', () => irAPagina(estado.pagina + 1));
window.addEventListener('hashchange', () => navegar());

enlazarAsientos(vistaMesa);
actualizarResultados();
navegar({ enfocar: false });
