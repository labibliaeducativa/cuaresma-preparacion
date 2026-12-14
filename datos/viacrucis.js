/**
 * Las 15 Estaciones del Santo Viacrucis (culminando en la Resurrección)
 */
const VIACRUCIS_ESTACIONES = [
  {
    numero: 1,
    titulo: "I Estación: Jesús es condenado a muerte",
    cita: "Mateo 27, 22-26",
    textoBiblico: "Pilato les preguntó: «¿Y qué hago con Jesús, llamado el Mesías?». Todos contestaron: «¡Que lo crucifiquen!». Entonces les soltó a Barrabás; y a Jesús, después de azotarlo, lo entregó para que lo crucificaran.",
    meditacion: "Jesús acepta en silencio una sentencia injusta por amor a nosotros. ¡Cuántas veces juzgamos y condenamos a nuestro prójimo sin escuchar!",
    oracion: "Señor Jesús, líbranos de ser jueces implacables de nuestros hermanos y danos un corazón misericordioso y justo. Amén."
  },
  {
    numero: 2,
    titulo: "II Estación: Jesús carga con la cruz",
    cita: "Juan 19, 17",
    textoBiblico: "Tomaron, pues, a Jesús, y él, cargando con su cruz, salió hacia el sitio llamado de la Calavera, que en hebreo se dice Gólgota.",
    meditacion: "Cristo abraza el madero pesado de nuestros pecados y dolores, transformando el instrumento de suplicio en árbol de salvación.",
    oracion: "Señor, enséñanos a aceptar con fe y paciencia las cruces cotidianas de nuestra vida y familia. Amén."
  },
  {
    numero: 3,
    titulo: "III Estación: Jesús cae por primera vez",
    cita: "Isaías 53, 4-5",
    textoBiblico: "Él soportó nuestros sufrimientos y aguantó nuestros dolores; fue traspasado por nuestras rebeliones, triturado por nuestros crímenes.",
    meditacion: "El peso de la cruz derriba al Hijo de Dios en tierra. Su caída nos recuerda que, aunque tropecemos, siempre podemos levantarnos con su gracia.",
    oracion: "Jesús caído, danos humildad para reconocer nuestras debilidades y fuerza para volver a levantarnos. Amén."
  },
  {
    numero: 4,
    titulo: "IV Estación: Jesús encuentra a su Santísima Madre",
    cita: "Lucas 2, 34-35",
    textoBiblico: "Simeón los bendijo y dijo a María, su madre: «Este ha sido puesto para que muchos en Israel caigan y se levanten... y a ti misma una espada te traspasará el alma».",
    meditacion: "Las miradas de Jesús y María se cruzan en silencio. En ese encuentro maternal se sostiene la esperanza en medio del dolor.",
    oracion: "Virgen Dolorosa, acompáñanos en nuestras pruebas y enséñanos a permanecer fieles junto a tu Hijo. Amén."
  },
  {
    numero: 5,
    titulo: "V Estación: El Cireneo ayuda a Jesús a llevar la cruz",
    cita: "Lucas 23, 26",
    textoBiblico: "Mientras lo conducían, echaron mano de un cierto Simón de Cirene, que volvía del campo, y le cargaron la cruz, para que la llevase detrás de Jesús.",
    meditacion: "Simón comienza cargando la cruz por obligación y termina descubriendo el honor de aliviar al Salvador. Servir al que sufre es servir a Cristo.",
    oracion: "Señor, haznos cirineos generosos para quienes hoy cargan enfermedades, soledad o pobreza. Amén."
  },
  {
    numero: 6,
    titulo: "VI Estación: La Verónica limpia el rostro de Jesús",
    cita: "Salmo 27 (26), 8-9",
    textoBiblico: "Oigo en mi corazón: «Buscad mi rostro». Tu rostro buscaré, Señor, no me escondas tu rostro.",
    meditacion: "Una mujer valiente se abre paso entre la multitud para enjugar el rostro desfigurado del Maestro, y recibe su imagen impresa en el lienzo.",
    oracion: "Jesús, imprime tu rostro de amor en nuestro corazón para reconocerte en cada hermano que sufre. Amén."
  },
  {
    numero: 7,
    titulo: "VII Estación: Jesús cae por segunda vez",
    cita: "Lamentaciones 3, 27-29",
    textoBiblico: "Bueno es para el hombre soportar el yugo desde su juventud. Que se siente solitario y silencioso, cuando el Señor se lo impone.",
    meditacion: "El cansancio se agudiza y Jesús vuelve a caer bajo el peso del madero, pero no abandona su misión redentora.",
    oracion: "Señor, cuando la reincidencia en el pecado nos desanime, sostennos con tu mano poderosa. Amén."
  },
  {
    numero: 8,
    titulo: "VIII Estación: Jesús consuela a las mujeres de Jerusalén",
    cita: "Lucas 23, 27-28",
    textoBiblico: "Lo seguía un gran gentío del pueblo, y de mujeres que se golpeaban el pecho y lanzaban lamentos por él. Jesús se volvió hacia ellas y les dijo: «Hijas de Jerusalén, no lloréis por mí, llorad por vosotras y por vuestros hijos».",
    meditacion: "Aun agotado, Jesús piensa en los demás y nos llama a una conversión auténtica que vaya más allá de la emoción pasajera.",
    oracion: "Maestro bueno, danos lágrimas de verdadero arrepentimiento y conversión sincera. Amén."
  },
    {
    numero: 9,
    titulo: "IX Estación: Jesús cae por tercera vez",
    cita: "Filipenses 2, 8",
    textoBiblico: "Se humilló a sí mismo, hecho obediente hasta la muerte, y una muerte de cruz.",
    meditacion: "A pocos pasos del Calvario, Jesús cae exhausto por tercera vez, entregando hasta su último aliento por nuestra salvación.",
    oracion: "Por tu tercera caída, Señor, levanta a los que han perdido toda esperanza en la vida. Amén."
  },
  {
    numero: 10,
    titulo: "X Estación: Jesús es despojado de sus vestiduras",
    cita: "Juan 19, 23-24",
    textoBiblico: "Los soldados, cuando crucificaron a Jesús, cogieron su ropa, haciendo cuatro partes, una para cada soldado, y apartaron la túnica.",
    meditacion: "Despojado de todo bien material y de su dignidad externa, Cristo se entrega totalmente desnudo al Padre por nosotros.",
    oracion: "Señor, despójanos del orgullo, la vanidad y el apego a las cosas pasajeras. Amén."
  },
  {
    numero: 11,
    titulo: "XI Estación: Jesús es clavado en la cruz",
    cita: "Lucas 23, 33-34",
    textoBiblico: "Cuando llegaron al lugar llamado «La Calavera», lo crucificaron allí, a él y a los malhechores. Jesús decía: «Padre, perdónalos, porque no saben lo que hacen».",
    meditacion: "Con las manos y los pies traspasados, Jesús responde al odio con la oración suprema del perdón.",
    oracion: "Jesús crucificado, danos la gracia de perdonar de corazón a quienes nos han ofendido. Amén."
  },
  {
    numero: 12,
    titulo: "XII Estación: Jesús muere en la cruz",
    cita: "Lucas 23, 46",
    textoBiblico: "Y Jesús, clamando con voz potente, dijo: «Padre, a tus manos encomiendo mi espíritu». Y, dicho esto, expiró.",
    meditacion: "En el silencio del Calvario, el amor llega hasta el extremo. De su costado abierto nace la Iglesia y brota la vida nueva.",
    oracion: "Señor, que tu muerte redentora nos alcance la vida eterna y nos enseñe a vivir entregados al amor. Amén."
  },
  {
    numero: 13,
    titulo: "XIII Estación: Jesús es bajado de la cruz y entregado a su Madre",
    cita: "Juan 19, 38",
    textoBiblico: "José de Arimatea, que era discípulo de Jesús, pidió a Pilato que le dejara llevarse el cuerpo de Jesús. Y Pilato lo autorizó.",
    meditacion: "María recibe en sus brazos el cuerpo sin vida de su Hijo, ofreciéndolo al Padre con fe inquebrantable.",
    oracion: "Madre de los Dolores, acógenos en tus brazos en la hora de nuestra muerte. Amén."
  },
  {
    numero: 14,
    titulo: "XIV Estación: Jesús es sepultado",
    cita: "Juan 19, 41-42",
    textoBiblico: "En el huerto donde lo crucificaron había un sepulcro nuevo donde nadie había sido enterrado todavía. Allí pusieron a Jesús.",
    meditacion: "El grano de trigo cae en tierra y guarda silencio. La piedra cierra el sepulcro, pero la promesa de Dios sigue viva.",
    oracion: "Señor, en los momentos de silencio y espera, mantén encendida en nosotros la llama de la fe. Amén."
  },
  {
    numero: 15,
    titulo: "XV Estación: ¡Jesús resucita glorioso!",
    cita: "Marcos 16, 6",
    textoBiblico: "«No os asustéis. Buscáis a Jesús Nazareno, el crucificado. No está aquí. Ha resucitado. Mirad el sitio donde lo pusieron».",
    meditacion: "La cruz no tuvo la última palabra. Cristo ha vencido a la muerte y abre para toda la humanidad el camino de la Resurrección.",
    oracion: "¡Aleluya, Señor Resucitado! Haznos testigos alegres de tu victoria sobre el pecado y la muerte. Amén."
  }
];
