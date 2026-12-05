/* Relaciona cada silla con su nombre: al señalar una, se colorean ambos. */
export function enlazarAsientos({ asientos, lista }) {
  const zonas = [asientos, lista];
  let fijado = null; // elegido con clic o toque

  const puestoDe = (e) => e.target.closest('[data-puesto]')?.dataset.puesto ?? null;
  const marcar = (puesto) =>
    zonas.forEach((zona) =>
      [...zona.children].forEach((el) =>
        el.classList.toggle('is-activo', puesto !== null && el.dataset.puesto === puesto),
      ),
    );

  zonas.forEach((zona) => {
    zona.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'mouse') marcar(puestoDe(e) ?? fijado);
    });
    zona.addEventListener('pointerout', (e) => {
      if (e.pointerType === 'mouse') marcar(fijado);
    });
    zona.addEventListener('click', (e) => {
      const puesto = puestoDe(e);
      fijado = puesto === fijado ? null : puesto;
      marcar(fijado);
    });
  });

  // Al cambiar de mesa se olvida la selección
  window.addEventListener('hashchange', () => { fijado = null; });
}
