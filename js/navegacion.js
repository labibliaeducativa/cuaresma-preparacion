/**
 * Control de vistas y navegación sin recarga
 */
const Navegacion = (() => {
  const vistas = document.querySelectorAll('.vista');
  const enlacesNav = document.querySelectorAll('.nav-enlace');
  const navPrincipal = document.getElementById('nav-principal');
  const btnMenuMovil = document.getElementById('btn-menu-movil');

  function mostrarVista(idVista) {
    vistas.forEach(vista => {
      vista.classList.remove('activa');
    });

    const vistaObjetivo = document.getElementById(`vista-${idVista}`);
    if (vistaObjetivo) {
      vistaObjetivo.classList.add('activa');
    }

    enlacesNav.forEach(enlace => {
      enlace.classList.toggle('activo', enlace.dataset.vista === idVista);
    });

    if (navPrincipal && navPrincipal.classList.contains('abierto')) {
      navPrincipal.classList.remove('abierto');
      btnMenuMovil.setAttribute('aria-expanded', 'false');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function iniciar() {
    document.addEventListener('click', (e) => {
      const disparadorVista = e.target.closest('[data-vista]');
      if (disparadorVista) {
        e.preventDefault();
        const destino = disparadorVista.dataset.vista;

        if (destino === 'viacrucis') {
          const accion = disparadorVista.dataset.accion || 'comenzar';
          Viacrucis.iniciar(accion);
          return;
        }

        mostrarVista(destino);
      }
    });

    if (btnMenuMovil && navPrincipal) {
      btnMenuMovil.addEventListener('click', () => {
        const abierto = navPrincipal.classList.toggle('abierto');
        btnMenuMovil.setAttribute('aria-expanded', String(abierto));
      });
    }
  }

  return { iniciar, mostrarVista };
})();
