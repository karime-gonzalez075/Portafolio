const configDestacados = {
  cantidad: 3,         // cuántos destacados se muestran
  diversificar: true   // true = mejor de cada clase; false = solo por puntaje
};

/* PROYECTOS
es = Español
en = English

id: Número único de identificación del proyecto.
puntaje: Número del 1 al 10 que decides tú. Cuanto más alto, más probable que salga en "Destacados"
         (ver SISTEMA DE DESTACADOS al final).
fijarDestacado: (opcional) true para forzar un proyecto en el Top 3 general.
categoria: Identificador interno para filtrar (string o array de strings). La PRIMERA es su "clase" para el Top 3.
etiqueta: Texto visible en la interfaz (siempre string por idioma).

titulo: Título del proyecto.
fecha: Fecha de realización del proyecto (texto visible).
fechaISO: Fecha en formato "AAAA-MM".
programas: Programas o herramientas utilizadas.
thumbnail: Imagen de portada de la tarjeta. Es una sola ruta "ruta.png" y NO cambia con el idioma.
galeria: Las imágenes del proyecto (dentro del modal).
         Si una imagen tiene texto, puede llevar versión en inglés: { es: "ruta.png", en: "ruta_en.png" }
         (sirve igual para galeria, galeriaProceso, imagenStoryboard y mediaUrl).
         Si no tiene texto, basta con "ruta.png".
resumen: Breve descripción del proyecto.

tipoContenido: Tipo de contenido del proyecto (galeria, sketchfab, animacion).
embedUrl: https://sketchfab.com/models/ID_DEL_MODELO/embed
imagenStoryboard: "assets/img/storyboard-1.webp",
galeriaProceso: [ // opcional (varias fotos del proceso)
// "assets/img/Animaciones/proceso_mesa_luz_1.jpg",
// "assets/img/Animaciones/proceso_bocetos_2.jpg"
// ],


videosExtra: [ // opcional (otro u otros videos)
      "assets/video/Countryballs/prueba_lapiz.mp4"
    ],

chips: Etiquetas o palabras clave que aparecen en el modal.
detalles: Descripción detallada del proyecto.
linkExterno: Enlace externo al proyecto.
*/

/*
Categorías válidas (data-filter en los botones):
3d-model
character-design
character-illustration
sheet-character
emoticon
chibi
graphic-design
games
animation-2d
animation-3d
storyboard
*/

const proyectos = [
  {
    id: 1,
    puntaje: 7,
    categoria: "animation-2d",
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
    puntaje: 7,
    categoria: "animation-2d",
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
    puntaje: 7,
    categoria: "animation-2d",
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
    puntaje: 8,
    categoria: "3d-model",
    etiqueta: { es: "Modelos 3D", en: "3D Models" },

    titulo: { es: "Walkman Deportivo todo clima", en: "Walkman Sport all weather" },
    fecha: { es: "Trabajado en Noviembre 2026", en: "Worked on in November 2026" },
    fechaISO: "2026-11",
    programas: ["Maya 3D", "Substance Painter", "Sketchfab"],
    thumbnail: "assets/img/Portadas/Sketchfab/Walkman.png",

    resumen: {
      es: "Se recreó digitalmente desde cero este reproductor portátil de casetes" +
          " para el museo digital de multimedia UMNG en Sketchfab.",

      en: "This portable cassette player was digitally recreated from scratch for " +
          "the UMNG digital multimedia museum in Sketchfab."
    },

    tipoContenido: "sketchfab",
    embedUrl: "https://sketchfab.com/models/3dff32a4294e4f978d7e49e38241c854/embed",
    galeriaProceso: [
      {
        es: "assets/img/ES/Walkman_Referencia.png",
        en: "assets/img/EN/Walkman_Reference.png"
      }
    ],
    chips: {
      es: ["Modelos 3D", "Texturizado"],
      en: ["3D Models", "Texturing"]
    },

    detalles: {
      es: "Esta pieza representa un gemelo digital del icónico Walkman Sport All Weather amarillo con radio AM/FM, " +
          "desarrollado como proyecto final de render para el museo virtual de telecomunicaciones de la UMNG en Sketchfab. " +
          "Elegí este modelo por su valor personal y técnico: al haber tenido mi madre uno en su juventud, pude estudiar de cerca " +
          "su funcionamiento real para lograr la mayor fidelidad posible en la réplica.\n\n" +
          "Para su producción, realicé el modelado tanto en baja como en alta poligonización y el despliegue de mapas UV en " +
          "Autodesk Maya, preparando la geometría para el texturizado y la creación de materiales PBR en Adobe Substance Painter.",

      en: "This piece represents a digital twin of the iconic yellow Walkman Sport All Weather with AM/FM radio, developed as " +
          "a final rendering project for the UMNG virtual telecommunications museum on Sketchfab. I chose this model for its personal " +
          "and technical value: since my mother had one in her youth, I was able to closely study how it works in real life to achieve " +
          "the highest possible fidelity in the replica.\n\n" +
          "For its production, I handled both low- and high-poly modeling and UV unwrapping in Autodesk Maya, preparing the geometry " +
          "for texturing and PBR material creation in Adobe Substance Painter."
    }
  },

  {
    id: 5,
    puntaje: 8,
    categoria: "3d-model",
    etiqueta: { es: "Modelos 3D", en: "3D Models" },

    titulo: { es: "Nintendo Game Boy 1989", en: "Nintendo Game Boy 1989" },
    fecha: { es: "Trabajado en Octubre 2026", en: "Worked on in October 2026" },
    fechaISO: "2026-10",
    programas: ["Maya 3D", "Substance Painter", "Sketchfab"],
    thumbnail: "assets/img/Portadas/Sketchfab/Game Boy.png",
    
    resumen: {
      es: "Réplica 3D de la clásica consola portátil Nintendo Game Boy de 1989, desarrollada como reto de modelado y texturizado de objetos retro.",
      en: "A 3D replica of the classic Nintendo Game Boy handheld console from 1989, created as a challenge in modelling and texturing retro objects."
    },

    tipoContenido: "sketchfab",
    embedUrl: "https://sketchfab.com/models/c854664700d74d45a8e4d5f910efe105/embed",
    chips: {
      es: ["Modelos 3D", "Texturizado"],
      en: ["3D Models","Texturing"]
    },

    detalles: {
      es: "Para este proyecto, modelé y organicé la consola como un grupo compuesto por sus piezas independientes: carcasa principal, "+
      "cruceta direccional (D-pad), botones A y B, y los botones Select y Start.\n\n"+
      "Posteriormente, desarrollé todo el acabado visual en Adobe Substance Painter, combinando generadores procedurales y máscaras para"+
      "simular el desgaste y la suciedad acumulada en los bordes por su antigüedad, además de integrar los detalles tipográficos más"+
      "cercanos al original y un mapa emisivo para recrear el brillo de la pantalla encendida.",
      
      en: "For this project, I modelled and organised the controller as a group comprising its individual parts: the main casing, "+
      "the directional pad (D-pad), the A and B buttons, and the Select and Start buttons.\n\n"+
      "I then developed the entire visual finish in Adobe Substance Painter, combining procedural generators and masks to simulate"+
      "the wear and tear and accumulated grime on the edges due to its age, as well as integrating typographic details that were as"+
      "close as possible to the original and an emissive map to recreate the glow of the screen when switched on."
    }
  },

  {
    id: 6,
    puntaje: 9,
    categoria: ["character-design", "games"],
    etiqueta: { es: "Character Design", en: "Character Design" },

    titulo: { es: "Doble Trago", en: "Double Shot Game" },
    fecha: { es: "Trabajado en Agosto 2026", en: "Worked on in August 2026" },
    fechaISO: "2026-08",
    programas: ["Clip Studio Paint"],
    thumbnail: "assets/img/Portadas/Games/Mockaup.png",
    galeria: [
      {
        es: "assets/img/ES/Game/DobleTrago/Personajes_Argentina.png",
        en: ""
      },
      {
        es: "assets/img/ES/Game/DobleTrago/Personajes_Colombia.png",
        en: ""
      },
      {
        es: "assets/img/ES/Game/DobleTrago/Personajes_Mexico.png",
        en: ""
      },
      "assets/img/ES/Game/DobleTrago/Fondos del bar_barra.png",
      "assets/img/ES/Game/DobleTrago/Assets_elementos.png",
      "assets/img/ES/Game/DobleTrago/Fondos del bar.png"
    ],

    linkExterno: "https://samb027.itch.io/doble-trago",
    resumen: {
      es: "Doble Trago es un videojuego educativo 2D para mayores de 14 años donde participé como diseñadora de personajes y assets.",
      en: "Double Shot is a 2D educational video game for ages 14 and up where I participated as a character and asset designer."
    },

    tipoContenido: "galeria",
    chips: {
      es: ["Character Design", "Arte e ilustración"],
      en: ["Character Design", "Art & Illustration"]
    },
    detalles: {
      es: "Doble Trago es un videojuego educativo diseñado para explorar la diversidad lingüística de Hispanoamérica a través "+
      "de la simulación de un bar. En este espacio interactivo, el jugador asume el rol de un bartender que atiende a clientes "+
      "de distintos países del continente, preparando cócteles a partir de botellas con palabras y jergas locales para responder "+
      "a cada solicitud según la nacionalidad y la edad del personaje.\n\n"+
      "Durante el desarrollo del proyecto, me encargué del diseño de los personajes principales y secundarios, así como de su "+
      "sistema de expresiones faciales. Mi enfoque consistió en evitar estereotipos y lograr que lucieran como personas cotidianas "+
      "y reales que podrías encontrarte en las calles de cada país.",

      en: "Double Shot is an educational video game designed to explore the linguistic diversity of Latin America through a "+
      "bar simulation. In this interactive space, the player takes on the role of a barman who serves customers from different "+
      "countries across the continent, mixing cocktails using bottles labelled with local words and slang to fulfil each request "+
      "according to the character’s nationality and age.\n\n"+
      "During the course of the project, I was responsible for designing the main and secondary characters, as well as their "+
      "facial expression system. My approach was to avoid stereotypes and ensure they looked like ordinary, real people you "+
      "might come across on the streets of each country."
    }
  },

  {
    id: 7,
    puntaje: 5,
    categoria: "animation-2d",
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
      es: "Corto de animación tradicional 2D centrado en una acrobacia sobre azoteas, desarrollado como continuación de una "+
      "secuencia narrativa bajo el reto académico de contar una historia en un límite estricto de 3 segundos. A partir de un "+
      "concepto espontáneo para estos dos principios de la animación, elegí un personaje tipo stickman para enfocar toda la "+
      "atención en el movimiento y la física del salto frente a un entorno urbano dibujado a lápiz.\n\n"+
      "Para su ejecución, dibujé la escena cuadro a cuadro en papel sobre mesa de luz y regleta, priorizando el ritmo visual "+
      "y la claridad de la acción. En este fragmento apliqué el principio de Anticipación para cargar de impulso y peso al "+
      "personaje antes de despegar, junto con el método de Animación Pose a Pose para estructurar con precisión los puntos "+
      "clave de la acrobacia aérea antes de completar los cuadros intermedios.",

      en: "A traditional 2D animated short film centred on a rooftop stunt, developed as a continuation of a narrative sequence "+
      "as part of an academic challenge to tell a story within a strict 3-second time limit. Starting from a spontaneous concept "+
      "for these two animation pioneers, I chose a stickman-style character to focus all attention on the movement and physics of "+
      "the jump against a pencil-drawn urban backdrop.\n\n"+
      "To bring this to life, I drew the scene frame by frame on paper using a light table and a peg bar, prioritising visual "+
      "timing and the clarity of the action. In this sequence, I applied the principle of Anticipation to imbue the character with "+
      "momentum and weight before take-off, alongside the Pose-to-Pose animation method to precisely structure the key points of "+
      "the acrobatic aerial movement before completing the in-between frames."
    }
  },

  {
    id: 8,
    puntaje: 10,
    categoria: "games",
    etiqueta: { es: "Videojuegos", en: "Video Games" },

    titulo: { es: "La leyenda del Sombrerón", en: "The Legend of El Sombrerón" },
    fecha: { es: "Trabajado en Julio 2026", en: "Worked on in July 2026" },
    fechaISO: "2026-07",
    programas: ["Unity", "Visual Studio Code"],
    thumbnail: "assets/img/Portadas/Games/Intro.png",

    mediaUrl: "assets/video/TRAILER El Sombreron.mp4",
    galeria: [
      "assets/img/ES/Game/El_Sombreron/Base.jpg",
      "assets/img/ES/Game/El_Sombreron/Dama cantada.jpg",
      "assets/img/ES/Game/El_Sombreron/El borracho.jpg",
      "assets/img/ES/Game/El_Sombreron/El ladron.jpg",
      "assets/img/ES/Game/El_Sombreron/El peleador.jpg",
      "assets/img/ES/Game/El_Sombreron/el tramposo.jpg",
      "assets/img/ES/Game/El_Sombreron/npc hombre.jpg",
      "assets/img/ES/Game/El_Sombreron/npc mujer.jpg",
      "assets/img/ES/Game/El_Sombreron/UI_assets.jpg"
    ],
    linkExterno: "https://zergiopc.itch.io/la-leyenda-del-sombreron",
    resumen: {
      es: "Mecánicas interactivas, interfaz de usuario en Unity.",
      en: "Interactive mechanics, user interface in Unity."
    },

    tipoContenido: "galeria",
    chips: {
      es: ["Game Design", "UI", "Narrativa", "Character Design"],
      en: ["Game Design", "UI", "Narrative", "Character Design"]
    },
    detalles: {
      es: "Ambientado en el frío altiplano cundiboyacense, este videojuego sigue la sombría figura de un jinete espectral " +
          "de gran sombrero, quien, después de que el sol se oculta detrás de la cordillera, recorre las calles como un vigilante " +
          "en búsqueda de los conflictivos, con el fin de restaurar el orden en la comunidad.\n\n" +
          "Esta entidad no actúa por crueldad irracional; es una fuerza mística orientada a la corrección y la justicia comunitaria. " +
          "Su objetivo no es llevarse las almas, sino ‘cobijarlas’ bajo su sombrero para castigar y disolver sus vicios, actuando " +
          "como la personificación física del remordimiento colectivo de la región.\n\n" +
          "Durante el proyecto, asumí el rol de desarrolladora principal, encargándome tanto de la arquitectura técnica como de " +
          "programar las mecánicas de juego, además de asumir de emergencia el rol de diseño e integración de la interfaz de " +
          "usuario (UI) para garantizar una entrega a tiempo. Paralelamente, desarrollé el trasfondo de los personajes (NPC), " +
          "su aspecto y los efectos visuales (VFX) que ambientan el juego.",

      en: "Set in the cold highlands of Cundiboyacense, this video game follows the sombre figure of a spectral horseman wearing " +
          "a large hat, who, once the sun has set behind the mountain range, roams the streets like a night watchman in search of " +
          "troublemakers, with the purpose of restoring order to the community.\n\n" +
          "This entity does not act out of irrational cruelty; it is a mystical force dedicated to correction and communal justice. " +
          "Its objective is not to take souls, rather to ‘shelter’ them under its hat in order to punish and eradicate their vices, " +
          "acting as the physical embodiment of the region’s collective remorse.\n\n" +
          "During the project, I took on the role of lead developer, handling both the technical architecture and the programming of " +
          "the game mechanics, as well as stepping in at short notice to design and integrate the user interface (UI) to ensure " +
          "on-time delivery. At the same time, I developed the backstories for the NPCs, their appearance and the visual effects (VFX) " +
          "that set the atmosphere of the game."
    }
  },

  
  {
    id: 9,
    puntaje: 6,
    categoria: "animation-2d",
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
      es: "Corto independiente de animación tradicional 2D centrado en la caída de una gota de lluvia desde la rama "+
      "de un árbol, desarrollado dentro de una serie de ejercicios académicos sobre los 12 principios de la animación "+
      "bajo un límite estricto de 3 segundos. Concebida como una pieza autoconclusiva, la escena transmite la delicadeza "+
      "y la física del agua en un entorno natural ilustrado a lápiz.\n\n"+
      "Para su ejecución, trabajé cuadro a cuadro utilizando la técnica clásica de papel sobre mesa de luz y regleta, "+
      "enfocándome en dominar dos principios fundamentales del movimiento: Acelerar y desacelerar, controlando la tensión "+
      "inicial cuando la gota se forma y se desprende lentamente de la rama antes de ganar velocidad en caída libre; y "+
      "Dibujo Sólido, manteniendo la tridimensionalidad, el volumen y la perspectiva tanto de la gota en movimiento como "+
      "de la corteza y las ramas del árbol.",

      en: "An independent 2D traditional animation short film focusing on a raindrop falling from a tree branch, created "+
      "as part of a series of academic exercises on the 12 principles of animation, within a strict 3-second time limit. "+
      "Conceived as a self-contained piece, the scene conveys the delicacy and physics of water in a natural setting "+
      "illustrated in pencil.\n\n"+
      "To create it, I worked frame by frame using the classic technique of paper on a light table and a ruler, focusing "+
      "on mastering two fundamental principles of movement: Slow In and Slow Out, controlling the initial tension as the "+
      "droplet forms and slowly detaches from the branch before gaining speed in free fall; and solid drawing, maintaining "+
      "the three-dimensionality, volume and perspective of both the moving drop and the tree’s bark and branches."
    }
  },

  {
    id: 10,
    puntaje: 5,
    categoria: "animation-2d",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Blueprint Vs. Modelado de marioneta", en: "Blueprint Vs. Puppet Modeling" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Portadas/Animaciones/Blueprint VS Modelado.png",
    mediaUrl: "assets/video/Blueprint Vs. Modelado.mp4",
    galeria: [
      {
        es: "assets/img/ES/Marioneta_Peru.png",
        en: "assets/img/EN/Puppet_Peru.png"
      }
    ],

    resumen: {
      es: "Muestra de muñeco base modelado a mano con su plano técnico",
      en: "Sample of a hand-modelled base doll with its blueprint"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación"],
      en: ["Animation"]
    },
    detalles: {
      es: "Presentación comparativa entre el plano técnico y la marioneta física terminada para animación stop-motion, " +
          "mostrada mediante un giro continuo de 360° sobre su propio eje. Esta rotación permite apreciar la fidelidad volumétrica " +
          "entre el diseño 2D y la escultura desde todos sus ángulos: frente, tres cuartos frontal, perfil, tres cuartos posterior " +
          "y espalda, tanto hacia la derecha como hacia la izquierda.\n\n" +
          "Para la fabricación del personaje, construí primero un esqueleto interno articulado con alambre dulce que permite posar " +
          "y animar sus extremidades con precisión. Sobre esta estructura base, modelé a mano los volúmenes, el rostro y el vestuario " +
          "en porcelanicrón, cuidando cada proporción para trasladar fielmente las líneas guía del plano a un modelo tridimensional funcional.",

      en: "A comparative presentation of the blueprint and the finished physical puppet for stop-motion animation, " +
          "shown via a continuous 360° rotation around its own axis. This rotation allows the volumetric fidelity between " +
          "the 2D design and the sculpture to be appreciated from all angles: front, three-quarter front, profile, three-quarter " +
          "rear and back, both to the right and to the left.\n\n" +
          "To create the character, I first constructed an internal articulated skeleton using soft wire, which allows the limbs " +
          "to be posed and animated with precision. On top of this base structure, I hand-modelled the body, face and costume in " +
          "Porcelanicrón, paying close attention to every proportion to faithfully translate the guide lines from the sketch into " +
          "a functional three-dimensional model."
    }
  },
  {
    id: 11,
    puntaje: 9,
    categoria: "character-illustration",
    etiqueta: { es: "Personaje ilustrado", en: "Character Illustration" },

    titulo: { es: "Ilustración Janus Cat", en: "Illustration Janus Cat" },
    fecha: { es: "Trabajado en Noviembre 2026", en: "Worked on in November 2026" },
    fechaISO: "2026-11",
    programas: { es: ["Clip Studio Paint"], en: ["Clip Studio Paint"] },
    thumbnail: "assets/img/Ilustraciones/Janus Cat/Janus cat.jpg",

    galeria: ["assets/img/Ilustraciones/Janus Cat/Janus cat.jpg", "assets/img/Ilustraciones/Janus Cat/Janus cat_silueta.jpg",
              "assets/img/Ilustraciones/Janus Cat/Janus cat_Blackwhite.jpg", "assets/img/Ilustraciones/Janus Cat/Janus cat_lineart.jpg"],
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
];


/*
  {
    id: 9,
    puntaje: 5,
    categoria: ["3d-model", "animation-3d"],
    etiqueta: { es: "Modelos 3D", en: "3D Models" },
    titulo: { es: "Diorama de fantasía", en: "Fantasy Diorama" },
    fecha: { es: "Trabajado en Noviembre 2026", en: "Worked on in November 2026" },
    fechaISO: "2026-11",
    programas: ["Maya 3D", "Sketchfab"],
    thumbnail: "assets/img/Portadas/Sketchfab/DioramaFantasia.png",
    resumen: {
      es: "Se diseñó, a partir de un sketch, un diorama de fantasía de la habitación de un castillo",
      en: "A fantasy diorama of a castle room was designed from a sketch"
    },

    tipoContenido: "sketchfab",
    embedUrl: "https://sketchfab.com/models/8896f6e4c88e4d97b585d961f65726d0/embed",
    chips: {
      es: ["Modelos 3D"],
      en: ["3D Models"]
    },

    detalles: {
      es: "",
      en: ""
    }
  },


  {
    id: 10,
    puntaje: 4,
    categoria: "3d-model",
    etiqueta: { es: "Modelos 3D", en: "3D Models" },
    titulo: { es: "Personaje Snorlax", en: "Snorlax Character" },
    fecha: { es: "Trabajado en Agosto 2026", en: "Worked on in August 2026" },
    fechaISO: "2026-08",
    programas: ["Maya 3D", "Substance Painter", "Sketchfab"],
    thumbnail: "assets/img/Sketchfab/Snorlax.png",
    resumen: {
      es: "Modelado, UV mapping y texturizado",
      en: "Modeling, UV mapping and texturing."
    },

    tipoContenido: "sketchfab",
    embedUrl: "https://sketchfab.com/models/8c92ee70066d4d6385b622610e7a4dd6/embed",
    chips: {
      es: ["Modelos 3D", "Mapas de UV", "Texturizado"],
      en: ["3D Models", "UV Mapping", "Texturing"]
    },

    detalles: {
      es: "Se modeló un personaje desde cero; para eso se eligió el Pokémon Snorlax, al que se le aplicaron texturas y mapas de UV para su correcta visualización en 3D.",
      en: "A character was modeled from scratch, and for that, the Pokémon Snorlax was chosen. Textures and UV maps were applied for proper 3D visualization."
    }
  },

  */

/*
Ideas de proyectos anteriores (guardadas como referencia; ya no se usan):

{
    id: 7,
    destacadoGeneral: false,
    categoria: "anim-scripts",
    etiqueta: { es: "Animación", en: "Animation" },

    titulo: { es: "Animación, Guion Narrativo & Storyboard", en: "Animation, Narrative Script & Storyboard" },
    fecha: { es: "Trabajado en Septiembre 2026", en: "Worked on in September 2026" },
    thumbnail: "assets/img/storyboard-1.webp",
    mediaUrl: "assets/video/animacion-demo.mp4",
    guionTexto: {
      es: "INT. ESTUDIO CREATIVO - DÍA\n\nLa luz entra por la ventana sobre los bocetos.\n\nPERSONAJE\n(mirando el storyboard)\nCada plano debe contar la historia antes de que suene la primera línea.",
      en: "INT. CREATIVE STUDIO - DAY\n\nMorning light falls across the sketches.\n\nCHARACTER\n(looking at the storyboard)\nEvery shot should tell the story before the first line is spoken."
    },
    imagenStoryboard: "assets/img/storyboard-1.webp",
    resumen: {
      es: "Animación, guion literario/técnico y secuencia visual de storyboard.",
      en: "Animation, literary/technical script, and visual storyboard sequence."
    },

    tipoContenido: "animacion",
    detalles: {
      es: "Animación, guion original y planimetría visual desarrollada para preproducción audiovisual y videojuegos.",
      en: "Animation, original script, and visual boarding created for audiovisual preproduction and games."
    }
  },

  {
    id: 6,
    destacadoGeneral: false,
    categoria: "sheet-character",
    etiqueta: { es: "Sheet Character", en: "Sheet Character" },
    titulo: { es: "Character Sheet - Referencia de Producción", en: "Character Sheet - Production Reference" },
    fecha: { es: "Trabajado en Junio 2026", en: "Worked on in June 2026" },
    thumbnail: "assets/img/sheet-1.webp",
    galeria: ["assets/img/sheet-1.webp", "assets/img/sheet-2.webp"],
    resumen: {
      es: "Turnaround completo, expresiones faciales, vestuario y paleta de color.",
      en: "Full turnaround, facial expressions, outfit details, and color palette."
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Sheet Character", "Turnaround", "Expresiones", "Guía de Color"],
      en: ["Sheet Character", "Turnaround", "Expressions", "Color Guide"]
    },
    detalles: {
      es: "Hoja de referencia diseñada para producción 2D/3D con proporciones, vistas y expresiones clave.",
      en: "Reference sheet built for 2D/3D production with proportions, turnarounds, and key expressions."
    }
  },
  {
    id: 7,
    destacadoGeneral: false,
    categoria: "emoticon",
    etiqueta: { es: "Emoticon", en: "Emoticon" },
    titulo: { es: "Pack de Emoticons para Stream", en: "Stream Emoticon Pack" },
    fecha: { es: "Trabajado en Mayo 2026", en: "Worked on in May 2026" },
    thumbnail: "assets/img/emotes-1.webp",
    galeria: ["assets/img/emotes-1.webp", "assets/img/emotes-2.webp"],
    resumen: {
      es: "Set de emotes expresivos optimizados para Twitch y Discord.",
      en: "Expressive emote set optimized for Twitch and Discord."
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Emoticon", "Expresiones", "Twitch / Discord", "PNG Transparente"],
      en: ["Emoticon", "Expressions", "Twitch / Discord", "Transparent PNG"]
    },
    detalles: {
      es: "Diseñados con silueta clara y alto contraste para mantener legibilidad en 28px, 56px y 112px.",
      en: "Designed with clear silhouettes and strong contrast for readability at 28px, 56px, and 112px."
    }
  },
  {
    id: 8,
    destacadoGeneral: false,
    categoria: "chibi",
    etiqueta: { es: "Chibi Illustration", en: "Chibi Illustration" },
    titulo: { es: "Chibi Illustration Full Color", en: "Full Color Chibi Illustration" },
    fecha: { es: "Trabajado en Abril 2026", en: "Worked on in April 2026" },
    thumbnail: "assets/img/chibi-1.webp",
    galeria: ["assets/img/chibi-1.webp"],
    resumen: {
      es: "Ilustración estilo chibi con acabado limpio y colores vibrantes.",
      en: "Chibi-style illustration with clean linework and vibrant colors."
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Chibi Illustration", "Ilustración Digital", "Comisiones"],
      en: ["Chibi Illustration", "Digital Illustration", "Commissions"]
    },
    detalles: {
      es: "Ilustración de personaje estilizado para comisiones personales, avatares y merchandising.",
      en: "Stylized character illustration for personal commissions, avatars, and merch."
    }
  },
  {
    id: 9,
    destacadoGeneral: false,
    categoria: "graphic-design",
    etiqueta: { es: "Graphic Design", en: "Graphic Design" },
    titulo: { es: "Identidad Visual & Piezas Gráficas", en: "Visual Identity & Graphic Pieces" },
    fecha: { es: "Trabajado en Marzo 2026", en: "Worked on in March 2026" },
    thumbnail: "assets/img/graphic-1.webp",
    galeria: ["assets/img/graphic-1.webp", "assets/img/graphic-2.webp"],
    resumen: {
      es: "Diseño editorial, branding y piezas gráficas promocionales.",
      en: "Editorial layout, branding, and promotional graphic pieces."
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Graphic Design", "Branding", "Illustrator", "Composición"],
      en: ["Graphic Design", "Branding", "Illustrator", "Layout"]
    },
    detalles: {
      es: "Aplicación de jerarquía tipográfica, composición y teoría del color.",
      en: "Typography hierarchy, layout composition, and color theory applied to brand assets."
    }
  },
];
*/