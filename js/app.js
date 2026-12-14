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
