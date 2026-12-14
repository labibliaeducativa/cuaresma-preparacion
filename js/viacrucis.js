/**
 * Lógica interactiva del Santo Viacrucis (15 estaciones con acceso libre)
 */
const Viacrucis = (() => {
  let estacionActual = 0;

  function iniciar(modo = 'comenzar') {
    if (modo === 'indice') {
      renderizarIndice();
    } else {
      estacionActual = 0;
      renderizarEstacion(0);
    }
    Navegacion.mostrarVista('detalle');
  }

  function renderizarIndice() {
    const contenedor = document.getElementById('contenedor-detalle');
    const tarjetas = VIACRUCIS_ESTACIONES.map((est, idx) => `
      <article class="card-celebracion ${est.numero === 15 ? 'card-resurreccion' : ''}" onclick="Viacrucis.irA(${idx})">
        <span class="card-fecha">Estación ${est.numero} de 15</span>
        <h3>${est.titulo}</h3>
        <p>${est.cita}</p>
        <span class="card-link">Rezar esta estación →</span>
      </article>
    `).join('');

    contenedor.innerHTML = `
      <div style="padding: 2.5rem 0 4rem;">
        <button class="btn btn-contorno" data-vista="momento1" style="margin-bottom: 1.5rem;">
          ← Volver al Momento 1: Cuaresma
        </button>
        <header style="margin-bottom: 2rem;">
          <span class="etiqueta-libre" style="color: var(--vino);">Acceso Libre · 15 Estaciones</span>
          <h1 style="color: var(--morado-profundo); margin-bottom: 0.5rem;">El Santo Viacrucis</h1>
          <p style="color: var(--texto-medio);">Selecciona cualquier estación para meditar o inicia el recorrido completo desde la I Estación hasta la Resurrección.</p>
          <button class="btn btn-dorado" style="margin-top: 1rem;" onclick="Viacrucis.irA(0)">Comenzar desde la I Estación</button>
        </header>
        <div class="grid-tarjetas">${tarjetas}</div>
      </div>
    `;
  }

  function renderizarEstacion(indice) {
    estacionActual = indice;
    const est = VIACRUCIS_ESTACIONES[indice];
    const contenedor = document.getElementById('contenedor-detalle');

    contenedor.innerHTML = `
      <div style="padding: 2.5rem 0 4rem; max-width: 820px; margin: 0 auto;">
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem;">
          <button class="btn btn-contorno" data-vista="momento1">← Salir del Viacrucis</button>
          <button class="btn btn-contorno" onclick="Viacrucis.verIndice()">Ver las 15 Estaciones</button>
        </div>

        <article style="background: var(--marfil-claro); border-radius: 12px; padding: 2rem; border-top: 5px solid ${est.numero === 15 ? 'var(--dorado)' : 'var(--vino)'}; box-shadow: var(--sombra-suave);">
          <span style="display: inline-block; font-weight: bold; color: var(--vino); margin-bottom: 0.4rem;">
            Estación ${est.numero} de ${VIACRUCIS_ESTACIONES.length}
          </span>
          <h1 style="color: var(--morado-profundo); margin-bottom: 1rem;">${est.titulo}</h1>
          <p style="font-style: italic; color: var(--texto-medio); margin-bottom: 1.25rem;">
            Te adoramos, Cristo, y te bendecimos. — Porque por tu Santa Cruz redimiste al mundo.
          </p>

          <div style="background: var(--blanco); padding: 1.25rem; border-left: 4px solid var(--dorado); border-radius: 8px; margin-bottom: 1.25rem;">
            <strong style="color: var(--morado-profundo); display: block; margin-bottom: 0.35rem;">Palabra de Dios (${est.cita})</strong>
            <p>${est.textoBiblico}</p>
          </div>

          <div style="margin-bottom: 1.25rem;">
            <strong style="color: var(--morado-profundo); display: block; margin-bottom: 0.35rem;">Meditación</strong>
            <p>${est.meditacion}</p>
          </div>

          <div style="background: rgba(53, 45, 67, 0.06); padding: 1.25rem; border-radius: 8px; margin-bottom: 1.75rem;">
            <strong style="color: var(--morado-profundo); display: block; margin-bottom: 0.35rem;">Oración</strong>
            <p>${est.oracion}</p>
          </div>

          <div style="display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
            <button class="btn btn-contorno" ${indice === 0 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : `onclick="Viacrucis.irA(${indice - 1})"`}>
              ← Estación anterior
            </button>
            ${indice < VIACRUCIS_ESTACIONES.length - 1
              ? `<button class="btn btn-vino" onclick="Viacrucis.irA(${indice + 1})">Siguiente estación →</button>`
              : `<button class="btn btn-dorado" data-vista="momento1">Finalizar Viacrucis ✝</button>`
            }
          </div>
        </article>
      </div>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return {
    iniciar,
    irA: renderizarEstacion,
    verIndice: renderizarIndice
  };
})();
