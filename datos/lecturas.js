/**
 * Contenido bíblico, litúrgico y formativo por celebración (2027)
 */
const CONTENIDO_CELEBRACIONES = {
  "ceniza": {
    cita: "Mateo 6, 1-6. 16-18",
    evangelio: "«Cuidad de no practicar vuestra justicia delante de los hombres para ser vistos por ellos... Tú, cuando ores, entra en tu aposento, cierra la puerta y ora a tu Padre, que está en lo secreto».",
    explicacion: "Con la imposición de la ceniza iniciamos los cuarenta días de preparación hacia la Pascua. Las tres prácticas cuaresmales —oración, ayuno y limosna— nos reorientan hacia Dios, hacia nosotros mismos y hacia los hermanos.",
    oracion: "Señor, concédenos iniciar con santo ayuno esta jornada de penitencia, para que la austeridad nos fortalezca en el combate espiritual. Amén."
  },
  "domingo1": {
    cita: "Mateo 4, 1-11",
    evangelio: "«Entonces Jesús fue llevado al desierto por el Espíritu para ser tentado por el diablo. Y después de hacer ayuno durante cuarenta días y cuarenta noches, al fin sintió hambre».",
    explicacion: "En el desierto Jesús vence las tentaciones del pan fácil, la espectacularidad y el poder mundano apoyándose en la Palabra de Dios.",
    oracion: "Padre nuestro, haz que la Palabra de tu Hijo sea nuestro alimento y fortaleza frente a toda tentación. Amén."
  },
  "domingo2": {
    cita: "Mateo 17, 1-9",
    evangelio: "«Se transfiguró delante de ellos, y su rostro resplandecía como el sol, y sus vestidos se volvieron blancos como la luz... "Este es mi Hijo, el amado, mi predilecto. Escuchadlo"».",
    explicacion: "Antes de subir a Jerusalén hacia la cruz, Jesús muestra su gloria a Pedro, Santiago y Juan para sostener su fe en la prueba.",
    oracion: "Señor Jesús, transfigura nuestro corazón con la luz de tu Evangelio y enséñanos a escucharte cada día. Amén."
  },
  "domingo3": {
    cita: "Juan 4, 5-42",
    evangelio: "«El que beba del agua que yo le daré nunca más tendrá sed: el agua que yo le daré se convertirá dentro de él en un surtidor de agua que salta hasta la vida eterna».",
    explicacion: "Junto al pozo de Jacob, Jesús dialoga con la mujer samaritana, sana su historia y le revela el culto en espíritu y verdad.",
    oracion: "Señor, danos siempre de esa agua viva que sacia la sed profunda de nuestra alma. Amén."
  },
  "domingo4": {
    cita: "Juan 9, 1-41",
    evangelio: "«Mientras estoy en el mundo, soy la luz del mundo... Fue, se lavó, y volvió con vista».",
    explicacion: "En el Domingo Laetare (de la alegría), Cristo devuelve la vista al ciego de nacimiento: pasar de las tinieblas a la luz es el camino bautismal de la fe.",
    oracion: "Cristo, Luz del mundo, abre los ojos de nuestra fe para reconocerte y seguirte con alegría. Amén."
  },
  "domingo5": {
    cita: "Juan 11, 1-45",
    evangelio: "«Yo soy la resurrección y la vida: el que cree en mí, aunque haya muerto, vivirá».",
    explicacion: "Ante la tumba de su amigo Lázaro, Jesús llora con humanidad verdadera y manifiesta su poder divino sobre la muerte.",
    oracion: "Señor, tú que eres la Resurrección y la Vida, desata todo aquello que hoy nos mantiene atados y devuélvenos la esperanza. Amén."
  },
  "preparacion": {
    cita: "Joel 2, 12-13 · Mateo 25, 35-40",
    evangelio: "«Convertíos a mí de todo corazón, con ayuno, con llanto, con luto. Rasgad vuestros corazones, no vuestros vestidos».",
    explicacion: "La Cuaresma es escuela de reconciliación (sacramento de la Confesión), oración perseverante, ayuno solidario y obras de misericordia corporales y espirituales.",
    oracion: "Espíritu Santo, renueva nuestro corazón para vivir este tiempo como un verdadero camino de conversión. Amén."
  },
  "viernes-concilio": {
    cita: "Juan 19, 25-27",
    evangelio: "«Junto a la cruz de Jesús estaban su madre, la hermana de su madre, María, la de Cleofás, y María, la Magdalena».",
    explicacion: "Tradición muy arraigada en Venezuela antes del Domingo de Ramos: contemplamos a Nuestra Señora de los Dolores acompañando fielmente a su Hijo en la víspera de su Pasión.",
    oracion: "Virgen de los Dolores, enséñanos a acompañar con amor fiel a Jesús en la cruz de cada hermano. Amén."
  },
  "ramos": {
    cita: "Mateo 21, 1-11 · Pasión según San Mateo",
    evangelio: "«¡Hosanna al Hijo de David! ¡Bendito el que viene en nombre del Señor! ¡Hosanna en el cielo!».",
    explicacion: "Con la bendición de las palmas aclamamos a Jesús como Rey humilde y pacífico que entra en Jerusalén para consumar su entrega pascual.",
    oracion: "Señor Jesús, abre las puertas de nuestro corazón para recibirte como Rey de paz y acompañarte en tu Pasión. Amén."
  },
  "lunes-santo": {
    cita: "Juan 12, 1-11",
    evangelio: "«María tomó una libra de perfume de nardo auténtico, muy costoso, le ungió los pies a Jesús y se los enjugó con su cabellera».",
    explicacion: "El gesto generoso de María de Betania anticipa la sepultura de Jesús y nos enseña que el amor verdadero no calcula ni escatima.",
    oracion: "Señor, que sepamos ofrecerte lo mejor de nuestra vida con generosidad y gratitud. Amén."
  },
  "martes-santo": {
    cita: "Juan 13, 21-33. 36-38",
    evangelio: "«En verdad, en verdad os digo: uno de vosotros me va a entregar... No cantará el gallo antes que me hayas negado tres veces».",
    explicacion: "Frente a la traición de Judas y la fragilidad de Pedro, el corazón de Jesús permanece firme en el amor fiel hasta el final.",
    oracion: "Maestro, líbranos de la traición y sostén nuestra fidelidad en los momentos de debilidad. Amén."
  },
  "miercoles-santo": {
    cita: "Mateo 26, 14-25",
    evangelio: "«¿Qué me dais si os lo entrego?». Y ellos le ajustaron treinta monedas de plata.",
    explicacion: "En Venezuela este día late con especial fervor en torno a la devoción del Nazareno de San Pablo y las procesiones penitenciales que preparan el Triduo Pascual.",
    oracion: "Jesús Nazareno, caminamos contigo cargando nuestras promesas y súplicas, confiando en tu misericordia. Amén."
  },
  "jueves-santo": {
    cita: "Juan 13, 1-15",
    evangelio: "«Si yo, el Maestro y el Señor, os he lavado los pies, también vosotros debéis lavaros los pies unos a otros».",
    explicacion: "Iniciamos el Triduo Pascual celebrando la institución de la Eucaristía, el Sacerdocio ministerial y el mandamiento nuevo del amor fraterno. En Venezuela se vive la tradicional visita a los Siete Monumentos.",
    oracion: "Señor Jesús, presente en la Eucaristía, haz de nuestra vida un servicio humilde a los demás. Amén."
  },
  "viernes-santo": {
    cita: "Juan 18, 1 – 19, 42",
    evangelio: "«Todo está cumplido». E, inclinando la cabeza, entregó el espíritu.",
    explicacion: "Día de ayuno, silencio y adoración de la Santa Cruz. Meditamos las Siete Palabras de Jesús en el Calvario, donde el amor vence al pecado.",
    oracion: "Adoramos tu cruz, Señor, y alabamos y glorificamos tu santa Resurrección. Amén."
  },
  "sabado-santo": {
    cita: "Mateo 27, 57-66 · Vigilia Pascual",
    evangelio: "«Pasado el sábado, al alborear el primer día de la semana, fueron María la Magdalena y la otra María a ver el sepulcro».",
    explicacion: "Durante el día la Iglesia vela en silencio junto al sepulcro; por la noche celebra la solemne Vigilia Pascual con la bendición del fuego nuevo, el Cirio Pascual, el Pregón y el agua bautismal.",
    oracion: "Señor, en el silencio de este día enséñanos a esperar con fe el amanecer de tu Resurrección. Amén."
  },
  "resurreccion": {
    cita: "Juan 20, 1-9",
    evangelio: "«Vio y creyó. Pues hasta entonces no habían entendido la Escritura: que él había de resucitar de entre los muertos».",
    explicacion: "¡Feliz Pascua de Resurrección! Cristo vive, el sepulcro está vacío y comienza la nueva creación. La esperanza cristiana tiene su fundamento en esta victoria.",
    oracion: "¡Cristo ha resucitado, aleluya! Llena nuestras familias y nuestra patria de tu paz, luz y vida nueva. Amén."
  }
};

const PlantillaEducativa = (() => {
  function buscarMetadata(id) {
    const todos = [...CALENDARIO_2027.momento1, ...CALENDARIO_2027.momento2];
    return todos.find(item => item.id === id);
  }

  function abrir(id) {
    const meta = buscarMetadata(id);
    const contenido = CONTENIDO_CELEBRACIONES[id];
    const contenedor = document.getElementById('contenedor-detalle');

    if (!meta || !contenido) return;

    const esMomento2 = CALENDARIO_2027.momento2.some(item => item.id === id);
    const vistaRegreso = esMomento2 ? 'momento2' : 'momento1';

    contenedor.innerHTML = `
      <div style="padding: 2.5rem 0 4rem; max-width: 840px; margin: 0 auto;">
        <button class="btn btn-contorno" data-vista="${vistaRegreso}" style="margin-bottom: 1.5rem;">
          ← Volver a ${esMomento2 ? 'Semana Santa y Pascua' : 'El Camino de la Cuaresma'}
        </button>

        <article style="background: var(--marfil-claro); border-radius: 12px; padding: 2rem; border-top: 5px solid var(--dorado); box-shadow: var(--sombra-suave);">
          <span style="display: inline-block; font-size: 0.85rem; font-weight: 600; color: var(--vino); margin-bottom: 0.4rem;">
            ${meta.fecha} · Color litúrgico: ${meta.colorLiturgico}
          </span>
          <h1 style="color: var(--morado-profundo); margin-bottom: 0.35rem;">${meta.titulo}</h1>
          <p style="font-family: Georgia, serif; font-style: italic; color: var(--texto-medio); margin-bottom: 1.5rem;">
            ${meta.subtitulo}
          </p>

          <div style="background: var(--blanco); padding: 1.35rem; border-left: 4px solid var(--morado-profundo); border-radius: 8px; margin-bottom: 1.35rem;">
            <strong style="color: var(--morado-profundo); display: block; margin-bottom: 0.4rem;">
              Evangelio del día (${contenido.cita})
            </strong>
            <p style="font-style: italic;">${contenido.evangelio}</p>
          </div>

          <div style="margin-bottom: 1.35rem;">
            <strong style="color: var(--morado-profundo); display: block; margin-bottom: 0.4rem;">
              Sentido Litúrgico y Espiritual
            </strong>
            <p>${contenido.explicacion}</p>
          </div>

          <div style="background: rgba(53, 45, 67, 0.06); padding: 1.35rem; border-radius: 8px;">
            <strong style="color: var(--morado-profundo); display: block; margin-bottom: 0.4rem;">
              Oración
            </strong>
            <p>${contenido.oracion}</p>
          </div>
        </article>
      </div>
    `;

    Navegacion.mostrarVista('detalle');
  }

  return { abrir };
})();
