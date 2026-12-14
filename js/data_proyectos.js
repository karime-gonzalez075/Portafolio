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
thumbnail: Imagen de vista previa del proyecto.
galeria: Las imágenes del proyecto.
resumen: Breve descripción del proyecto.

tipoContenido: Tipo de contenido del proyecto (galeria, sketchfab, animacion).
embedUrl: https://sketchfab.com/models/ID_DEL_MODELO/embed
imagenStoryboard: "assets/img/storyboard-1.webp",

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

    titulo: { es: "Primera parte Countryballs", en: "First Part Countryballs" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Animaciones/Parte1_Countryballs.png",
    mediaUrl: "assets/video/Countryballs/Animación - Principio 1 y 8.mp4",

    resumen: {
      es: "Primera parte de la Animación Countryballs",
      en: "First part of the Countryballs Animation"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Storyboard"],
      en: ["Animation", "Storyboard"]
    },
    detalles: {
      es: "Primera parte de la animación Countryballs, donde cuenta la historia de.",
      en: "First part of the Countryballs animation, developed from a storyboard."
    }
  },

  {
    id: 2,
    puntaje: 7,
    categoria: "animation-2d",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Segunda parte Countryballs", en: "Second Part Countryballs" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Animaciones/Parte2_Countryballs.png",
    mediaUrl: "assets/video/Countryballs/Animación - Principio 5 y 12.mp4",

    resumen: {
      es: "Segunda parte de la Animación Countryballs",
      en: "Second part of the Countryballs Animation"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Storyboard"],
      en: ["Animation", "Storyboard"]
    },
    detalles: {
      es: "Segunda parte de la animación Countryballs, trabajada a partir de un storyboard.",
      en: "Second part of the Countryballs animation, developed from a storyboard."
    }
  },

  {
    id: 3,
    puntaje: 7,
    categoria: "animation-2d",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Tercera parte Countryballs", en: "Third Part Countryballs" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Animaciones/Parte3_Countryballs.png",
    mediaUrl: "assets/video/Countryballs/Animación - Principio 3 y 10.mp4",

    resumen: {
      es: "Tercera parte de la Animación Countryballs",
      en: "Third part of the Countryballs Animation"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación", "Storyboard"],
      en: ["Animation", "Storyboard"]
    },
    detalles: {
      es: "Tercera parte de la animación Countryballs, trabajada a partir de un storyboard.",
      en: "Third part of the Countryballs animation, developed from a storyboard."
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
    thumbnail: "assets/img/Sketchfab/Walkman.png",
    resumen: {
      es: "Modelado, UV mapping, texturizado y renderizado",
      en: "Modeling, UV mapping, texturing and rendering."
    },

    tipoContenido: "sketchfab",
    embedUrl: "https://sketchfab.com/models/3dff32a4294e4f978d7e49e38241c854/embed",
    chips: {
      es: ["Modelos 3D", "Render", "Mapas de UV", "Texturizado"],
      en: ["3D Models", "Render", "UV Mapping", "Texturing"]
    },

    detalles: {
      es: "Se recreó digitalmente desde cero este reproductor portátil de casetes y radio AM/FM " +
          "para el museo digital de multimedia UMNG en Sketchfab como una actividad de la clase de Render.",
      en: "This portable cassette and AM/FM radio player was digitally recreated from scratch for " +
          "the UMNG digital multimedia museum in Sketchfab as an activity for the Rendering class."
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
    thumbnail: "assets/img/Sketchfab/Game Boy.png",
    resumen: {
      es: "Modelado, UV mapping, texturizado y renderizado",
      en: "Modeling, UV mapping, texturing and rendering."
    },

    tipoContenido: "sketchfab",
    embedUrl: "https://sketchfab.com/models/c854664700d74d45a8e4d5f910efe105/embed",
    chips: {
      es: ["Modelos 3D", "Render", "Mapas de UV", "Texturizado"],
      en: ["3D Models", "Render", "UV Mapping", "Texturing"]
    },

    detalles: {
      es: "Se asignó la tarea de modelar un objeto retro y, para ello, se eligió una consola Game Boy desarrollada en 1989 por Nintendo.",
      en: "The task was to model a retro object and, for that, a Game Boy console developed in 1989 by Nintendo was chosen."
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
    thumbnail: "assets/img/Game/DobleTrago/Mockaup.png",
    galeria: [
      "assets/img/Game/DobleTrago/Personajes_Argentina.png",
      "assets/img/Game/DobleTrago/Personajes_Colombia.png",
      "assets/img/Game/DobleTrago/Personajes_México.png"
    ],

    linkExterno: "https://samb027.itch.io/doble-trago",
    resumen: {
      es: "Doble Trago es un videojuego educativo 2D para mayores de 14 años donde participé como " +
          "diseñadora de personajes y assets.",
      en: "Double Shot is a 2D educational video game for ages 14 and up where I participated as a character and asset designer."
    },

    tipoContenido: "galeria",
    chips: {
      es: ["Character Design", "Arte e ilustración"],
      en: ["Character Design", "Art & Illustration"]
    },
    detalles: {
      es: "Doble Trago es un videojuego educativo cuyo objetivo es mostrar " +
          "las diferencias lingüísticas en los países hispanoamericanos, " +
          "simulando un bar donde entran clientes de todos los países del " +
          "continente americano con una solicitud. El objetivo del jugador es " +
          "adoptar el rol de un bartender que hace cócteles con botellas que " +
          "contienen palabras y jergas para dar respuesta a los pedidos de " +
          "los diversos clientes, teniendo en cuenta su nacionalidad y edad.\n\n" +
          "Mi rol durante el proyecto fue diseñar los personajes " +
          "principales y secundarios, así como sus expresiones y atuendos, " +
          "para cada país.",

      en: "Double Shot is an educational video game whose objective is to show " +
          "the linguistic differences in Spanish-speaking countries, " +
          "simulating a bar where customers from all over the American continent " +
          "come with a request. The player's objective is to adopt the role of a bartender " +
          "who makes cocktails with bottles containing words and slang to respond to the orders " +
          "of the various customers, taking into account their nationality and age.\n\n" +
          "My role during the project was to design the main and secondary characters, " +
          "as well as their expressions and costumes, for each country."
    }
  },

  {
    id: 7,
    puntaje: 5,
    categoria: "animation-2d",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Principios 2 y 4 de la animación", en: "Animation Principles 2 and 4" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Animaciones/Principios_2y4.png",
    mediaUrl: "assets/video/Animación - Principio 2 y 4.mp4",

    resumen: {
      es: "Animación ejemplo de los principios de la animación",
      en: "Example animation of the principles of animation"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación"],
      en: ["Animation"]
    },
    detalles: {
      es: "El principio de la animación...",
      en: "The principle of animation..."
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
    programas: ["Unity", "C#"],
    thumbnail: "assets/img/Game/El_Sombreron/Intro.png",
    galeria: ["assets/img/Game/El_Sombreron/Intro.png"],
    linkExterno: "https://zergiopc.itch.io/la-leyenda-del-sombreron",
    resumen: {
      es: "Mecánicas interactivas, interfaz de usuario en Unity.",
      en: "Interactive mechanics, user interface in Unity."
    },

    tipoContenido: "galeria",
    chips: {
      es: ["Unity", "C#", "Game Design", "UI / Narrativa"],
      en: ["Unity", "C#", "Game Design", "UI / Narrative"]
    },
    detalles: {
      es: "En el frío altiplano cundiboyacense se encuentra la sombría figura de un jinete espectral de gran sombrero, " +
          "que cabalga por los pueblos en las noches como un vigilante en búsqueda de los conflictivos, después de que el sol " +
          "se oculta detrás de la cordillera, con el fin de restaurar el orden en la comunidad.\n\n" +
          "Esta entidad no actúa por crueldad irracional; es una fuerza mística orientada a la corrección y la justicia comunitaria. " +
          "Su objetivo no es llevarse las almas, sino 'cobijarse' bajo su sombrero para castigar y disolver sus vicios, actuando como " +
          "la personificación física del remordimiento colectivizado de la región.\n\n" +
          "Mi participación en el proyecto fue la de desarrolladora principal programando las mecánicas de juego, diseñadora de " +
          "interfaz de usuario, la narrativa interactiva con desarrollo de personajes y creación de VFX.",

      en: "In the cold highlands of Cundiboyacense, there is the eerie figure of a spectral rider with a large hat, who rides " +
          "through the towns at night as a vigilante in search of the unruly, after the sun sets behind the mountain range, in order " +
          "to restore order in the community.\n\n" +
          "This entity does not act out of irrational cruelty; it is a mystical force oriented towards correction and community justice. " +
          "Its goal is not to take souls, but to 'shelter' under its hat to punish and dissolve their vices, acting as the physical " +
          "personification of the collectivized remorse of the region.\n\n" +
          "My participation in the project was as lead developer programming the game mechanics, user interface designer, " +
          "interactive narrative with character development, and VFX creation."
    }
  },

  {
    id: 9,
    puntaje: 5,
    categoria: ["3d-model", "animation-3d"],
    etiqueta: { es: "Modelos 3D", en: "3D Models" },
    titulo: { es: "Diorama de fantasía", en: "Fantasy Diorama" },
    fecha: { es: "Trabajado en Noviembre 2026", en: "Worked on in November 2026" },
    fechaISO: "2026-11",
    programas: ["Maya 3D", "Substance Painter", "Sketchfab"],
    thumbnail: "assets/img/Sketchfab/DioramaFantasia.png",
    resumen: {
      es: "Modelado, animado, UV mapping, texturizado y renderizado",
      en: "Modeling, animating, UV mapping, texturing and rendering."
    },

    tipoContenido: "sketchfab",
    embedUrl: "https://sketchfab.com/models/8896f6e4c88e4d97b585d961f65726d0/embed",
    chips: {
      es: ["Modelos 3D", "Animación 3D", "Render", "Mapas de UV", "Texturizado"],
      en: ["3D Models", "3D Animation", "Render", "UV Mapping", "Texturing"]
    },

    detalles: {
      es: "Se diseñó, a partir de un sketch, un diorama de fantasía de la habitación de un castillo, con animación y renderizado de luces y materiales.",
      en: "A fantasy diorama of a castle room was designed from a sketch, with animation and rendering of lights and materials."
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

  {
    id: 11,
    puntaje: 6,
    categoria: "animation-2d",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Principios 6 y 11 de la animación", en: "Animation Principles 6 and 11" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Animaciones/Principios_6y11.png",
    mediaUrl: "assets/video/Animación - Principio 6 y 11.mp4",

    resumen: {
      es: "Animación ejemplo de los principios de la animación",
      en: "Example animation of the principles of animation"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación"],
      en: ["Animation"]
    },
    detalles: {
      es: "El principio de la animación...",
      en: "The principle of animation..."
    }
  },

  {
    id: 12,
    puntaje: 5,
    categoria: "animation-2d",
    etiqueta: { es: "Animación 2D", en: "2D Animation" },

    titulo: { es: "Blueprint Vs. Modelado de marioneta", en: "Blueprint Vs. Puppet Modeling" },
    fecha: { es: "Trabajado en Agosto 2023", en: "Worked on in August 2023" },
    fechaISO: "2023-08",
    programas: { es: ["Tradicional", "Premiere Pro"], en: ["Traditional", "Premiere Pro"] },
    thumbnail: "assets/img/Animaciones/Blueprint VS Modelado.png",
    mediaUrl: "assets/video/Blueprint Vs. Modelado.mp4",

    resumen: {
      es: "Animación ejemplo de los principios de la animación",
      en: "Example animation of the principles of animation"
    },

    tipoContenido: "animacion",
    chips: {
      es: ["Animación"],
      en: ["Animation"]
    },
    detalles: {
      es: "El principio de la animación...",
      en: "The principle of animation..."
    }
  }
];

/* =====================================================================
   SISTEMA DE DESTACADOS (simple)

   1) Cada proyecto tiene un "puntaje" del 1 al 10. Tú decides qué tan bueno
      te parece: 10 = lo mejor que has hecho, 1 = el que menos quieres mostrar.

   2) TOP 3 GENERAL: se toma el mejor proyecto de cada "clase"
      (la PRIMERA categoría de "categoria") y se muestran los 3 con
      mayor puntaje. Así los destacados cubren distintas áreas.
      Si dos empatan, gana el más reciente.

   3) POR ÁREA (botón del embudo): los 3 con mayor puntaje de esa categoría.

   4) fijarDestacado: true en un proyecto lo fuerza dentro del Top 3 general.

   5) Para ver el ranking: abre la consola del navegador (F12) y escribe
      verRankingDestacados()
   ===================================================================== */

const configDestacados = {
  cantidad: 3,         // cuántos destacados se muestran
  diversificar: true   // true = mejor de cada clase; false = solo por puntaje
};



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
    id: 5,
    destacadoGeneral: false,
    categoria: "character-illustration",
    etiqueta: { es: "Character Illustration", en: "Character Illustration" },
    titulo: { es: "Ilustración de Personaje a Color", en: "Full Color Character Illustration" },
    fecha: { es: "Trabajado en Julio 2026", en: "Worked on in July 2026" },
    thumbnail: "assets/img/char-illus-1.webp",
    galeria: ["assets/img/char-illus-1.webp", "assets/img/char-illus-2.webp"],
    resumen: {
      es: "Ilustraciones narrativas enfocadas en iluminación, pose, expresión y acabado.",
      en: "Narrative illustrations focused on lighting, pose, expression, and finish."
    },
    tipoContenido: "galeria",
    chips: {
      es: ["Character Illustration", "Iluminación", "Arte e ilustración", "Composición"],
      en: ["Character Illustration", "Lighting", "Art & Illustration", "Composition"]
    },
    detalles: {
      es: "Ilustración final de personaje cuidando atmósfera, color, pose dinámica y expresividad.",
      en: "Finished character artwork emphasizing mood, color, dynamic posing, and expressiveness."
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