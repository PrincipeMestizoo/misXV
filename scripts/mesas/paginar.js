/* Paginación genérica de cualquier lista. */
export function paginar(elementos, pagina, porPagina) {
  const total = Math.max(1, Math.ceil(elementos.length / porPagina));
  const actual = Math.min(Math.max(1, pagina), total);
  const inicio = (actual - 1) * porPagina;
  return { actual, total, elementos: elementos.slice(inicio, inicio + porPagina) };
}
