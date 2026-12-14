/**
 * Calendario Litúrgico Venezolano 2027 - Del Desierto a la Resurrección
 */
const CALENDARIO_2027 = {
  momento1: [
    {
      id: "ceniza",
      bloque: "inicio",
      fecha: "Miércoles 10 de febrero de 2027",
      titulo: "Miércoles de Ceniza",
      subtitulo: "Apertura del tiempo cuaresmal",
      colorLiturgico: "Morado",
      tipo: "solemnidad-inicio",
      resumen: "Ayuno, oración, limosna y el llamado a la conversión."
    },
    {
      id: "domingo1",
      bloque: "domingos",
      fecha: "Domingo 14 de febrero de 2027",
      titulo: "I Domingo de Cuaresma",
      subtitulo: "Las tentaciones de Jesús",
      colorLiturgico: "Morado",
      tipo: "domingo",
      resumen: "Jesús en el desierto, en oración, frente a la prueba."
    },
    {
      id: "domingo2",
      bloque: "domingos",
      fecha: "Domingo 21 de febrero de 2027",
      titulo: "II Domingo de Cuaresma",
      subtitulo: "La Transfiguración del Señor",
      colorLiturgico: "Morado",
      tipo: "domingo",
      resumen: "El monte como lugar de encuentro con Dios y escucha de Cristo."
    },
    {
      id: "domingo3",
      bloque: "domingos",
      fecha: "Domingo 28 de febrero de 2027",
      titulo: "III Domingo de Cuaresma",
      subtitulo: "Jesús y la mujer samaritana",
      colorLiturgico: "Morado",
      tipo: "domingo",
      resumen: "El encuentro junto al pozo y el agua viva."
    },
    {
      id: "domingo4",
      bloque: "domingos",
      fecha: "Domingo 7 de marzo de 2027",
      titulo: "IV Domingo de Cuaresma (Laetare)",
      subtitulo: "El ciego de nacimiento",
      colorLiturgico: "Rosado (o Morado)",
      tipo: "domingo-laetare",
      resumen: "Domingo de la alegría: la luz de Cristo y la visión de la fe."
    },
    {
      id: "domingo5",
      bloque: "domingos",
      fecha: "Domingo 14 de marzo de 2027",
      titulo: "V Domingo de Cuaresma",
      subtitulo: "La resurrección de Lázaro",
      colorLiturgico: "Morado",
      tipo: "domingo",
      resumen: "Jesús como Resurrección y Vida ante el misterio de la muerte."
    },
    {
      id: "preparacion",
      bloque: "formacion",
      fecha: "Acompañamiento continuo",
      titulo: "Preparación y Acompañamiento Cuaresmal",
      subtitulo: "Temas de formación cristiana",
      colorLiturgico: "Morado",
      tipo: "formacion",
      resumen: "Oración, ayuno, caridad, reconciliación y obras de misericordia."
    },
    {
      id: "viernes-concilio",
      bloque: "formacion",
      fecha: "Viernes 19 de marzo de 2027",
      titulo: "Viernes de Concilio",
      subtitulo: "María ante el misterio de la Pasión",
      colorLiturgico: "Morado (Devoción mariana)",
      tipo: "tradicion-venezolana",
      resumen: "Tradición religiosa venezolana en torno a Nuestra Señora de los Dolores."
    }
  ],

momento2: [
    {
      id: "ramos",
      bloque: "dias-santos",
      fecha: "Domingo 21 de marzo de 2027",
      titulo: "Domingo de Ramos en la Pasión del Señor",
      subtitulo: "Entrada mesiánica en Jerusalén",
      colorLiturgico: "Rojo",
      tipo: "domingo-ramos",
      resumen: "Bendición de los ramos y proclamación de la Pasión del Señor."
    },
    {
      id: "lunes-santo",
      bloque: "dias-santos",
      fecha: "Lunes 22 de marzo de 2027",
      titulo: "Lunes Santo",
      subtitulo: "La unción de Jesús en Betania",
      colorLiturgico: "Morado",
      tipo: "feria-santa",
      resumen: "El gesto profético de María de Betania y el valor de la generosidad."
    },
    {
      id: "martes-santo",
      bloque: "dias-santos",
      fecha: "Martes 23 de marzo de 2027",
      titulo: "Martes Santo",
      subtitulo: "Jesús anuncia la traición y la negación",
      colorLiturgico: "Morado",
      tipo: "feria-santa",
      resumen: "Judas y Pedro: la fragilidad humana frente a la fidelidad de Jesús."
    },
    {
      id: "miercoles-santo",
      bloque: "dias-santos",
      fecha: "Miércoles 24 de marzo de 2027",
      titulo: "Miércoles Santo",
      subtitulo: "La traición de Judas y la entrega de Jesús",
      colorLiturgico: "Morado",
      tipo: "feria-santa",
      resumen: "Las treinta monedas de plata y la preparación para el Triduo Pascual."
    },
    {
      id: "jueves-santo",
      bloque: "triduo",
      fecha: "Jueves 25 de marzo de 2027",
      titulo: "Jueves Santo",
      subtitulo: "El amor que se hace servicio",
      colorLiturgico: "Blanco",
      tipo: "triduo-pascual",
      resumen: "Cena del Señor, Eucaristía, Sacerdocio y tradiciones venezolanas (7 Monumentos, Nazareno)."
    },
    {
      id: "viernes-santo",
      bloque: "triduo",
      fecha: "Viernes 26 de marzo de 2027",
      titulo: "Viernes Santo",
      subtitulo: "La Pasión y Muerte del Señor",
      colorLiturgico: "Rojo",
      tipo: "triduo-pascual",
      resumen: "Adoración de la Santa Cruz, las Siete Palabras y duelo de la Iglesia."
    },
    {
      id: "sabado-santo",
      bloque: "triduo",
      fecha: "Sábado 27 de marzo de 2027",
      titulo: "Sábado Santo",
      subtitulo: "El silencio, la espera y la esperanza",
      colorLiturgico: "Silencio / Blanco en Vigilia",
      tipo: "triduo-pascual",
      resumen: "El silencio junto al sepulcro y la solemne Vigilia Pascual nocturna."
    },
    {
      id: "resurreccion",
      bloque: "triduo",
      fecha: "Domingo 28 de marzo de 2027",
      titulo: "Domingo de Resurrección",
      subtitulo: "¡Cristo ha resucitado!",
      colorLiturgico: "Blanco / Dorado",
      tipo: "pascua",
      resumen: "El sepulcro vacío, la luz del Cirio Pascual y el triunfo de la vida nueva."
    }
  ]
};
