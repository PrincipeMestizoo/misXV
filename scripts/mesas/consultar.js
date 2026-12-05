/* Consultas sobre las mesas. Sin acceso al DOM: recibe los datos por parámetro. */

/** Ignora tildes, mayúsculas y espacios repetidos. */
export const normalizar = (texto) =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();

export function crearConsulta(registros) {
  const mesas = registros.map(({ numero, personas }) => ({
    numero,
    personas: personas.map(([nombre, esNino]) => ({ nombre, esNino, clave: normalizar(nombre) })),
  }));

  return {
    obtener: (numero) => mesas.find((mesa) => mesa.numero === numero) ?? null,

    /**
     * Mesas donde alguna persona coincide con todas las palabras escritas.
     * Con el texto vacío devuelve todas.
     */
    buscarPorNombre(texto) {
      const palabras = normalizar(texto).split(' ').filter(Boolean);
      const coincide = ({ clave }) => palabras.every((p) => clave.includes(p));

      return mesas
        .map((mesa) => ({ mesa, coincidencias: palabras.length ? mesa.personas.filter(coincide) : [] }))
        .filter(({ coincidencias }) => !palabras.length || coincidencias.length);
    },
  };
}
