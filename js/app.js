/**
 * Inicialización principal de Del Desierto a la Resurrección (2027)
 */
document.addEventListener('DOMContentLoaded', () => {
  Navegacion.iniciar();

  document.addEventListener('click', (e) => {
    const tarjetaDetalle = e.target.closest('[data-detalle]');
    if (tarjetaDetalle) {
      const idCelebracion = tarjetaDetalle.dataset.detalle;
      abrirDetalleCelebracion(idCelebracion);
    }
  });
});

function abrirDetalleCelebracion(id) {
  if (typeof PlantillaEducativa !== 'undefined') {
    PlantillaEducativa.abrir(id);
    return;
  }

  const contenedorDetalle = document.getElementById('contenedor-detalle');
  contenedorDetalle.innerHTML = `
    <div style="padding: 2.5rem 0 4rem;">
      <button class="btn btn-contorno" data-vista="momento1" style="margin-bottom: 1.5rem;">
        ← Regresar
      </button>
      <div style="background: var(--marfil-claro); padding: 2rem; border-radius: 12px; border-top: 4px solid var(--dorado);">
        <h2 style="color: var(--morado-profundo); margin-bottom: 0.75rem;">Cargando contenido formativo: ${id}</h2>
        <p>Este espacio está preparado para desplegar la lectura bíblica, explicación histórica, espiritual y cuestionario interactivo.</p>
      </div>
    </div>
  `;
  Navegacion.mostrarVista('detalle');
}
// Selector de tema de lectura (Clásico -> Dawn -> Noche)
(function() {
  const temas = [
    { id: 'clasico', nombre: 'Clásico' },
    { id: 'dawn', nombre: 'Dawn' },
    { id: 'noche', nombre: 'Noche' }
  ];
  const btnTema = document.getElementById('btn-tema');
  let indice = 0;

  function aplicarTema(idx) {
    const t = temas[idx];
    if (t.id === 'clasico') {
      document.documentElement.removeAttribute('data-tema');
    } else {
      document.documentElement.setAttribute('data-tema', t.id);
    }
    if (btnTema) btnTema.textContent = '🎨 Tema de lectura: ' + t.nombre;
    localStorage.setItem('tema_lectura_ss27', t.id);
  }

  const guardado = localStorage.getItem('tema_lectura_ss27');
  const idxGuardado = temas.findIndex(t => t.id === guardado);
  if (idxGuardado !== -1) indice = idxGuardado;
  aplicarTema(indice);

  if (btnTema) {
    btnTema.addEventListener('click', function() {
      indice = (indice + 1) % temas.length;
      aplicarTema(indice);
    });
  }
})();

