/* GALERÍA (resultados finales: ilustraciones y animaciones)
es = Español
en = English

Se ve en galeria.html como una cuadrícula de imágenes. Al hacer clic en una obra se abre la misma ventana que usan los proyectos.

id: Número único de identificación de la obra.
tipo: "ilustracion" o "animacion". Define en qué filtro de la galería aparece.
etiqueta: Texto que se ve al pasar el cursor sobre la obra, con { es, en }.
titulo: Título de la obra.
fecha: Fecha de realización (texto visible).
fechaISO: Fecha en formato "AAAA-MM". La galería muestra primero las obras más recientes.
programas: (opcional) Programas o técnicas utilizadas.
thumbnail: Imagen de la cuadrícula. Es una sola ruta "ruta.png" y NO cambia con el idioma.
galeria: (opcional) Las imágenes de la obra dentro de la ventana.
mediaUrl: (opcional) Video; se muestra arriba en la ventana y la obra lleva el icono de video.
galeriaProceso: (opcional) Imágenes de proceso o referencia; se muestran después de la galería.
         Si una imagen o video tiene texto, puede llevar { es: "ruta.png", en: "ruta_en.png" }
         (sirve en galeria, galeriaProceso y mediaUrl). Si no hay versión en inglés, se usa la de español.
versiones: (opcional) true para mostrar una imagen principal grande (la primera) y las demás debajo en fila pequeña.
resumen: Breve descripción de la obra.
chips: Etiquetas o palabras clave que aparecen en la ventana.
detalles: Descripción completa (se ve en la ventana).
tipoContenido: "galeria" (imágenes) o "animacion" (video).
*/

const obrasGaleria = [
  {
    id: 1,
    tipo: "animacion",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Parte 1: Countryballs, la vuelta al mundo", en: "Part 1: Countryballs, a trip round the world" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",

    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Portadas/Animaciones/Parte1_Countryballs.png",
    mediaUrl: "assets/video/Countryballs/Animation - Principio 1 y 8.mp4",

    resumen: {
      es: "Realizada mediante animación tradicional sobre papel, exploramos los principios de estirar, encoger y acción secundaria.",
      en: "Created using traditional animation on paper, we explored the principles of Squash and Stretch, and secondary action."
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Animación en papel", "Cuadro a cuadro"],
      en: ["Animation", "Paper animation", "Frame by frame"]
    },
    detalles: {
      es: "<strong>✦ Sinopsis: </strong>\n" +
          "En algún lugar de Asia Central, se encontraba la pequeña Uzbekistán pasando el rato cuando escuchó un ruido que le sobresaltó y le hizo mirar hacia arriba, solo para ver ¡a la gran Kazajistán cayendo del cielo! y lamentablemente cayendo encima de la pequeña Uzbekistán.\n" +
          "Kirguistán la encuentra aplastada a Uzbekistán y decide ayudarla al sacar una bomba de aire con el fin de volver a inflarla. Lamentablemente Kirguistán se distrae observando una nave alienígena pasar y termina inflando de más a Uzbekistán hasta que sale volando hacia un destino desconocido.\n\n" +

          "<strong>✦ Detalles: </strong>\n" +
          "Realizada como parte de un ejercicio académico para mostrar los 12 principios de la animación, se realizaron 5 videos que representaban cada uno 2 principios de la animación con un límite de 3 segundos por historia. Y dentro de esto se sacaron 3 videos secuencias que contaban una misma historia.\n" +
          "Creada utilizando la técnica de animación clásica de papel sobre mesa de luz, nació la primera parte de una historia de 3 partes sobre los “countryballs” que representa el principio 1 (estirar y encoger) y el principio 8 (acción secundaria).",

      en: "<strong>✦ Synopsis: </strong>\n" +
          "Somewhere in Central Asia, little Uzbekistan was hanging out when she heard a noise that startled her and made her look up, only to see big Kazakhstan falling from the sky! and unfortunately landing right on top of little Uzbekistan.\n" +
          "Kyrgyzstan finds Uzbekistan squashed and decides to help her by pulling out an air pump in order to inflate her back up. Unfortunately, Kyrgyzstan gets distracted watching an alien spaceship pass by and ends up overinflating Uzbekistan until she goes flying off toward an unknown destination.\n\n" +

          "<strong>✦ Details: </strong>\n" +
          "Created as part of an academic exercise to showcase the 12 principles of animation, 5 videos were produced, each representing 2 principles of animation with a limit of 3 seconds per story. Out of these, 3 sequence videos were extracted to tell a single story.\n" +
          "Made using the classic animation technique of paper on a light table, this became the first part of a 3-part story about “countryballs,” representing Principle 1 (squash and stretch) and Principle 8 (secondary action)."
    }
  },

  {
    id: 2,
    tipo: "animacion",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Parte 2: Countryballs, vuelo a Londres", en: "Part 2: Countryballs, flight to London" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Portadas/Animaciones/Parte2_Countryballs.png",
    mediaUrl: "assets/video/Countryballs/Animation - Principio 5 y 12.mp4",

    resumen: {
      es: "Realizada mediante animación tradicional sobre papel, exploramos los principios de Acción continuada y superpuesta, y el atractivo",
      en: "Created using traditional animation on paper, we explored the principles of Follow through & overlapping, and the Appeal"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Animación en papel", "Cuadro a cuadro"],
      en: ["Animation", "Paper animation", "Frame by frame"]
    },
    detalles: {
      es: "<strong>✦ Sinopsis:</strong>\n" +
          "En Europa, Francia camina por el muelle a hablar con Inglaterra, que vino de visita, cuando de repente del cielo cae Uzbekistán aplastando a Francia. Inglaterra, molesto, saca su bastón y se lo lanza a Uzbekistán mientras intentaba huir, al tiempo que todo esto es observado por España, que se retira rápidamente.\n" +
          "Inglaterra, al ver a Francia aplastada, saca una bomba de aire para ayudarla.\n\n" +

          "<strong>✦ Detalles:</strong>\n" +
          "Continuación de la secuencia narrativa realizada como ejercicio académico sobre los 12 principios de la animación bajo un límite de 3 segundos para contar la historia.\n" +
          "Creada utilizando la técnica de animación clásica de papel sobre mesa de luz, esta segunda parte de la historia de 3 partes sobre los “countryballs” representa el principio 5 (acción continuada y superpuesta) y el principio 12 (atractivo).",

      en: "<strong>✦ Synopsis:</strong>\n" +
          "In Europe, France is walking along the pier to talk to England, who came for a visit, when suddenly Uzbekistan falls from the sky, squashing France. Annoyed, England pulls out his cane and throws it at Uzbekistan as she tries to flee, while all of this is watched by Spain, who quickly slips away.\n" +
          "Seeing France squashed, England pulls out an air pump to help her.\n\n" +

          "<strong>✦ Details:</strong>\n" +
          "Continuation of the narrative sequence created as an academic exercise on the 12 principles of animation under a 3-second limit to tell the story.\n" +
          "Made using the classic animation technique of paper on a light table, this second part of the 3-part “countryballs” story represents Principle 5 (follow-through and overlapping action) and Principle 12 (appeal)."
    }
  },

  {
    id: 3,
    tipo: "animacion",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Parte 3: Countryballs, tierra mágica", en: "Part 3: Countryballs, Magicaland" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Portadas/Animaciones/Parte3_Countryballs.png",
    mediaUrl: "assets/video/Countryballs/Animation - Principio 3 y 10.mp4",

    resumen: {
      es: "Realizada mediante animación tradicional sobre papel, exploramos los principios de exageración y puesta en escena",
      en: "Created using traditional animation on paper, we explored the principles of exaggeration and staging"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Animación en papel", "Cuadro a cuadro"],
      en: ["Animation", "Paper animation", "Frame by frame"]
    },
    detalles: {
      es: "<strong>✦ Sinopsis:</strong>\n" +
          "En el norte de Sur América, se encuentra Colombia dándole un regalo a la pequeña Panamá cuando llega Francia y lo aplasta sobre la cabeza de Panamá.\n" +
          "Situación que molesta mucho a Colombia que crece enojado y ataca a Francia hasta mandarla lejos para consolar a la pequeña Panamá.\n\n" +

          "<strong>✦ Detalles:</strong>\n" +
          "Continuación de la secuencia narrativa realizada como ejercicio académico sobre los 12 principios de la animación bajo un límite de 3 segundos para contar la historia.\n" +
          "Creada utilizando la técnica de animación clásica de papel sobre mesa de luz, esta tercera parte de la historia de 3 partes sobre los “countryballs” representa el principio 3 (exageración) y el principio 10 (puesta en escena).",

      en: "<strong>✦ Synopsis:</strong>\n" +
          "In northern South America, Colombia is seen giving a present to little Panama when France arrives and smashes it right on Panama’s head.\n" +
          "This situation greatly annoys Colombia, which, growing angry, attacks France until it drives it away to console little Panama.\n\n" +

          "<strong>✦ Details:</strong>\n" +
          "Continuation of the narrative sequence created as an academic exercise on the 12 principles of animation under a 3-second limit to tell the story.\n" +
          "Made using the classic animation technique of paper on a light table, this third part of the 3-part “countryballs” story represents Principle 3 (exaggeration) and Principle 10 (staging)."
    }
  },

  {
    id: 4,
    tipo: "animacion",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Gimnasia con stickman", en: "Exercises with Stickman" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Portadas/Animaciones/GimnasiaStickman.png",
    mediaUrl: "assets/video/Animation - Principio 2 y 4.mp4",

    resumen: {
      es: "Realizada mediante animación tradicional sobre papel, exploramos los principios de anticipación y pose a pose",
      en: "Created using traditional animation on paper, we explored the principles of anticipation and pose-to-pose animation"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Animación en papel", "Cuadro a cuadro"],
      en: ["Animation", "Paper animation", "Frame by frame"]
    },
    detalles: {
      es: "Corto de animación tradicional 2D centrado en una acrobacia sobre azoteas, desarrollado como continuación de una " +
          "secuencia narrativa bajo el reto académico de contar una historia en un límite estricto de 3 segundos. A partir de un " +
          "concepto espontáneo para estos dos principios de la animación, elegí un personaje tipo stickman para enfocar toda la " +
          "atención en el movimiento y la física del salto frente a un entorno urbano dibujado a lápiz.\n\n" +
          "Para su ejecución, dibujé la escena cuadro a cuadro en papel sobre mesa de luz y regleta, priorizando el ritmo visual " +
          "y la claridad de la acción. En este fragmento apliqué el principio de Anticipación para cargar de impulso y peso al " +
          "personaje antes de despegar, junto con el método de Animación Pose a Pose para estructurar con precisión los puntos " +
          "clave de la acrobacia aérea antes de completar los cuadros intermedios.",

      en: "A traditional 2D animated short film centred on a rooftop stunt, developed as a continuation of a narrative sequence " +
          "as part of an academic challenge to tell a story within a strict 3-second time limit. Starting from a spontaneous concept " +
          "for these two animation principles, I chose a stickman-style character to focus all attention on the movement and physics of " +
          "the jump against a pencil-drawn urban backdrop.\n\n" +
          "To bring this to life, I drew the scene frame by frame on paper using a light table and a peg bar, prioritising visual " +
          "timing and the clarity of the action. In this sequence, I applied the principle of Anticipation to imbue the character with " +
          "momentum and weight before take-off, alongside the Pose-to-Pose animation method to precisely structure the key points of " +
          "the acrobatic aerial movement before completing the in-between frames."
    }
  },

  {
    id: 5,
    tipo: "animacion",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Gota de lluvia", en: "Raindrop" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Portadas/Animaciones/GotadeAgua.png",
    mediaUrl: "assets/video/Animation - Principio 6 y 11.mp4",

    resumen: {
      es: "Realizada mediante animación tradicional sobre papel, exploramos los principios de acelerar, desacelerar y dibujo sólido",
      en: "Created using traditional animation on paper, we explored the principles of Slow in & slow out and solid drawings"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Animación en papel", "Cuadro a cuadro"],
      en: ["Animation", "Paper animation", "Frame by frame"]
    },
    detalles: {
      es: "Corto independiente de animación tradicional 2D centrado en la caída de una gota de lluvia desde la rama " +
          "de un árbol, desarrollado dentro de una serie de ejercicios académicos sobre los 12 principios de la animación " +
          "bajo un límite estricto de 3 segundos. Concebida como una pieza autoconclusiva, la escena transmite la delicadeza " +
          "y la física del agua en un entorno natural ilustrado a lápiz.\n\n" +
          "Para su ejecución, trabajé cuadro a cuadro utilizando la técnica clásica de papel sobre mesa de luz y regleta, " +
          "enfocándome en dominar dos principios fundamentales del movimiento: Acelerar y desacelerar, controlando la tensión " +
          "inicial cuando la gota se forma y se desprende lentamente de la rama antes de ganar velocidad en caída libre; y " +
          "Dibujo Sólido, manteniendo la tridimensionalidad, el volumen y la perspectiva tanto de la gota en movimiento como " +
          "de la corteza y las ramas del árbol.",

      en: "An independent 2D traditional animation short film focusing on a raindrop falling from a tree branch, created " +
          "as part of a series of academic exercises on the 12 principles of animation, within a strict 3-second time limit. " +
          "Conceived as a self-contained piece, the scene conveys the delicacy and physics of water in a natural setting " +
          "illustrated in pencil.\n\n" +
          "To create it, I worked frame by frame using the classic technique of paper on a light table and a ruler, focusing " +
          "on mastering two fundamental principles of movement: Slow In and Slow Out, controlling the initial tension as the " +
          "droplet forms and slowly detaches from the branch before gaining speed in free fall; and solid drawing, maintaining " +
          "the three-dimensionality, volume and perspective of both the moving drop and the tree’s bark and branches."
    }
  },

  {
    id: 6,
    tipo: "ilustracion",
    etiqueta: { es: "Ilustración", en: "Illustration" },

    titulo: { es: "Ilustración Janus Cat", en: "Illustration Janus Cat" },
    fecha: { es: "Trabajado en Noviembre 2026", en: "Worked on in November 2026" },
    fechaISO: "2026-11",
    programas: { es: ["Clip Studio Paint"], en: ["Clip Studio Paint"] },
    thumbnail: "assets/img/Ilustraciones/Janus Cat/Janus cat.jpg",

    galeria: [
      "assets/img/Ilustraciones/Janus Cat/Janus cat.jpg",
      "assets/img/Ilustraciones/Janus Cat/Janus cat_silueta.jpg",
      "assets/img/Ilustraciones/Janus Cat/Janus cat_Blackwhite.jpg",
      "assets/img/Ilustraciones/Janus Cat/Janus cat_lineart.jpg"
    ],
    versiones: true,

    resumen: {
      es: "Ilustración digital de un gato de dos cabezas, explorando nuevos estilos y modelos",
      en: "Digital illustration of a two-headed cat, exploring new styles and designs"
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Ilustración"],
      en: ["Illustration"]
    },
    detalles: {
      es: "Esta ilustración nació a partir de un pedido bonus dejado en los comentarios de Tumblr, donde un usuario pidió ver cómo se vería " +
          "un gato de dos cabezas (Janus Cat) dibujado en mi estilo.\n\n" +
          "Funcionó como medio para explorar distintas elecciones del diseño y modelo de lo típico, donde se terminó desarrollando diferentes " +
          "acabados, como lo sería la versión blanco y negro, siluetas en colores y colores sólidos con lineart.",

      en: "This illustration came about as a result of a bonus request left in the comments on Tumblr, where a user asked to see what a " +
          "two-headed cat (Janus Cat) would look like drawn in my style.\n\n" +
          "It served as a way to explore different design and stylistic choices within the typical framework, which led to the development of " +
          "various finishes, such as the black-and-white version, coloured silhouettes and solid colours with line art."
    }
  },

  {
  id: 7,
    tipo: "ilustracion",
    etiqueta: { es: "Ilustración", en: "Illustration" },

    titulo: { es: "Satoru Gojo trend", en: "Satoru Gojo trend" },
    fecha: { es: "Trabajado en Diciembre 2026", en: "Worked on in December 2026" },
    fechaISO: "2026-12",
    programas: { es: ["Clip Studio Paint"], en: ["Clip Studio Paint"] },
    thumbnail: "assets/img/Ilustraciones/RageClip_Gojo/RageClip_Gojo.jpg",

    galeria: [
      "assets/img/Ilustraciones/RageClip_Gojo/RageClip_Gojo.jpg",
      "assets/img/Ilustraciones/RageClip_Gojo/RageClip_Gojo_ByN.jpg"
    ],
    versiones: false,

    resumen: {
      es: "Ilustración digital de un gato de dos cabezas, explorando nuevos estilos y modelos",
      en: "Digital illustration of a two-headed cat, exploring new styles and designs"
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Ilustración", "FanArt"],
      en: ["Illustration", "FanArt"]
    },
    detalles: {
      es: "Esta ilustración nació a partir de un pedido bonus dejado en los comentarios de Tumblr, donde un usuario pidió ver cómo se vería " +
          "un gato de dos cabezas (Janus Cat) dibujado en mi estilo.\n\n" +
          "Funcionó como medio para explorar distintas elecciones del diseño y modelo de lo típico, donde se terminó desarrollando diferentes " +
          "acabados, como lo sería la versión blanco y negro, siluetas en colores y colores sólidos con lineart.",

      en: "This illustration came about as a result of a bonus request left in the comments on Tumblr, where a user asked to see what a " +
          "two-headed cat (Janus Cat) would look like drawn in my style.\n\n" +
          "It served as a way to explore different design and stylistic choices within the typical framework, which led to the development of " +
          "various finishes, such as the black-and-white version, coloured silhouettes and solid colours with line art."
    }
  },
    {
  id: 7,
    tipo: "ilustracion",
    etiqueta: { es: "Ilustración", en: "Illustration" },

    titulo: { es: "Toy Freddy Redibujo", en: "Toy Freddy Redrawn" },
    fecha: { es: "Trabajado en Diciembre 2025", en: "Worked on in December 2025" },
    fechaISO: "2025-12",
    programas: { es: ["Clip Studio Paint"], en: ["Clip Studio Paint"] },
    thumbnail: "assets/img/Ilustraciones/ToyFreddy_Rework/ToyFreddy_Original.jpg",

    galeria: [
      "assets/img/Ilustraciones/ToyFreddy_Rework/ToyFreddy_Original.jpg",
      "assets/img/Ilustraciones/ToyFreddy_Rework/ToyFreddy_Oscuro.jpg",
      "assets/img/Ilustraciones/ToyFreddy_Rework/ToyFreddy_Lineart.jpg"
    ],
    versiones: true,

    resumen: {
      es: "Ilustración digital de un gato de dos cabezas, explorando nuevos estilos y modelos",
      en: "Digital illustration of a two-headed cat, exploring new styles and designs"
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Ilustración", "FanArt"],
      en: ["Illustration", "FanArt"]
    },
    detalles: {
      es: "Esta ilustración nació a partir de un pedido bonus dejado en los comentarios de Tumblr, donde un usuario pidió ver cómo se vería " +
          "un gato de dos cabezas (Janus Cat) dibujado en mi estilo.\n\n" +
          "Funcionó como medio para explorar distintas elecciones del diseño y modelo de lo típico, donde se terminó desarrollando diferentes " +
          "acabados, como lo sería la versión blanco y negro, siluetas en colores y colores sólidos con lineart.",

      en: "This illustration came about as a result of a bonus request left in the comments on Tumblr, where a user asked to see what a " +
          "two-headed cat (Janus Cat) would look like drawn in my style.\n\n" +
          "It served as a way to explore different design and stylistic choices within the typical framework, which led to the development of " +
          "various finishes, such as the black-and-white version, coloured silhouettes and solid colours with line art."
    }
  }

];