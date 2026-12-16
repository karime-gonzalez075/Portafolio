const configDestacados = {
  cantidad: 3,         // cuántos destacados se muestran
  diversificar: true   // true = mejor de cada clase; false = solo por puntaje
};

/* PROYECTOS (trabajos con proceso, trailers, assets, evidencias o modelos 3D)
Las ilustraciones y animaciones cortas van en data_galeria.js
es = Español
en = English

DATOS BÁSICOS
id: Número único de identificación del proyecto.
puntaje: Número del 1 al 10 que decides tú. Con más puntaje, el proyecto sale primero en la lista y es más probable que salga en "Destacados".
fijarDestacado: (opcional) true para forzar un proyecto en el Top 3 general.
categoria: Identificador de la lista categoriasProyectos (string o array de strings). La PRIMERA es su "clase" para el Top 3.
etiqueta: Texto visible en la interfaz (siempre string por idioma).
titulo: Título del proyecto.
fecha: Fecha de realización del proyecto (texto visible).
fechaISO: Fecha en formato "AAAA-MM".
programas: Programas o herramientas utilizadas.
resumen: Breve descripción del proyecto (se ve en la tarjeta).
chips: Etiquetas o palabras clave que aparecen en el modal.
detalles: Descripción detallada del proyecto (se ve en el modal).
linkExterno: (opcional) Enlace externo al proyecto.

IMÁGENES Y VIDEO
thumbnail: Imagen de portada de la tarjeta. Es una sola ruta "ruta.png" y NO cambia con el idioma.
galeria: Las imágenes del proyecto dentro del modal.
galeriaProceso: (opcional) Fotos o imágenes de proceso o referencia; se muestran después de la galería (o bajo el visor 3D).
imagenStoryboard: (opcional) Imagen de storyboard; se muestra al final de la galería.
mediaUrl: (opcional) Video del proyecto; se muestra arriba en el modal.
guionTexto: (opcional) Texto de un guion, con { es, en }.
Versión en inglés: si una imagen o video tiene texto, puede llevar { es: "ruta.png", en: "ruta_en.png" }
         (sirve en galeria, galeriaProceso, imagenStoryboard y mediaUrl). Si no hay versión en inglés, se usa la de español.
versiones: (opcional) true para mostrar la galería con una imagen principal grande (la primera) y las demás
           debajo en fila pequeña; al hacer clic en una, pasa a ser la principal.

TIPO DE CONTENIDO
tipoContenido: "galeria" (imágenes y/o video) o "sketchfab" (modelo 3D).
embedUrl: (solo sketchfab) https://sketchfab.com/models/ID_DEL_MODELO/embed
*/

/* CATEGORÍAS DE PROYECTOS
Cada botón de filtro de Proyectos y de Inicio sale de esta lista, y solo aparece si hay al menos un proyecto con esa categoría.
Para crear una categoría nueva, agrégala aquí y úsala en el "categoria" de un proyecto.
Todos los modelos 3D van en "3d-model" y se distinguen con etiquetas (chips): Objetos, Personajes o Escenarios.
Los storyboards van en "storyboard" y los cortometrajes animados en "animation".
*/
const categoriasProyectos = [
  { id: "games",            nombre: { es: "Videojuegos",            en: "Video Games" } },
  { id: "character-design", nombre: { es: "Diseño de personajes",   en: "Character Design" } },
  { id: "worldbuilding",    nombre: { es: "Construcción de mundos", en: "World Building" } },
  { id: "concept-art",      nombre: { es: "Concept Art",            en: "Concept Art" } },
  { id: "3d-model",         nombre: { es: "Modelado 3D",            en: "3D Modeling" } },
  { id: "animation",        nombre: { es: "Animación",              en: "Animation" } },
  { id: "storyboard",       nombre: { es: "Storyboard",             en: "Storyboard" } }
];

const proyectos = [
  {
    id: 1,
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
      es: ["Modelos 3D", "Objetos", "Texturizado"],
      en: ["3D Models", "Props", "Texturing"]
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
    id: 2,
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
      es: ["Modelos 3D", "Objetos", "Texturizado"],
      en: ["3D Models", "Props", "Texturing"]
    },

    detalles: {
      es: "Para este proyecto, modelé y organicé la consola como un grupo compuesto por sus piezas independientes: carcasa principal, " +
          "cruceta direccional (D-pad), botones A y B, y los botones Select y Start.\n\n" +
          "Posteriormente, desarrollé todo el acabado visual en Adobe Substance Painter, combinando generadores procedurales y máscaras para " +
          "simular el desgaste y la suciedad acumulada en los bordes por su antigüedad, además de integrar los detalles tipográficos más " +
          "cercanos al original y un mapa emisivo para recrear el brillo de la pantalla encendida.",

      en: "For this project, I modelled and organised the console as a group comprising its individual parts: the main casing, " +
          "the directional pad (D-pad), the A and B buttons, and the Select and Start buttons.\n\n" +
          "I then developed the entire visual finish in Adobe Substance Painter, combining procedural generators and masks to simulate " +
          "the wear and tear and accumulated grime on the edges due to its age, as well as integrating typographic details that were as " +
          "close as possible to the original and an emissive map to recreate the glow of the screen when switched on."
    }
  },

  {
    id: 3,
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
      es: "Doble Trago es un videojuego educativo diseñado para explorar la diversidad lingüística de Hispanoamérica a través " +
          "de la simulación de un bar. En este espacio interactivo, el jugador asume el rol de un bartender que atiende a clientes " +
          "de distintos países del continente, preparando cócteles a partir de botellas con palabras y jergas locales para responder " +
          "a cada solicitud según la nacionalidad y la edad del personaje.\n\n" +
          "Durante el desarrollo del proyecto, me encargué del diseño de los personajes principales y secundarios, así como de su " +
          "sistema de expresiones faciales. Mi enfoque consistió en evitar estereotipos y lograr que lucieran como personas cotidianas " +
          "y reales que podrías encontrarte en las calles de cada país.",

      en: "Double Shot is an educational video game designed to explore the linguistic diversity of Latin America through a " +
          "bar simulation. In this interactive space, the player takes on the role of a barman who serves customers from different " +
          "countries across the continent, mixing cocktails using bottles labelled with local words and slang to fulfil each request " +
          "according to the character’s nationality and age.\n\n" +
          "During the course of the project, I was responsible for designing the main and secondary characters, as well as their " +
          "facial expression system. My approach was to avoid stereotypes and ensure they looked like ordinary, real people you " +
          "might come across on the streets of each country."
    }
  },

  {
    id: 4,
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
];


/*
PROYECTOS DESACTIVADOS (para volver a usarlos, pásalos arriba dentro de la lista y cámbiales el id)

  {
    id: 5,
    puntaje: 5,
    categoria: "3d-model",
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
      es: ["Modelos 3D", "Escenarios"],
      en: ["3D Models", "Environments"]
    },

    detalles: {
      es: "",
      en: ""
    }
  },

  {
    id: 6,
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
      es: ["Modelos 3D", "Personajes", "Mapas de UV", "Texturizado"],
      en: ["3D Models", "Characters", "UV Mapping", "Texturing"]
    },

    detalles: {
      es: "Se modeló un personaje desde cero; para eso se eligió el Pokémon Snorlax, al que se le aplicaron texturas y mapas de UV para su correcta visualización en 3D.",
      en: "A character was modeled from scratch, and for that, the Pokémon Snorlax was chosen. Textures and UV maps were applied for proper 3D visualization."
    }
  },

  {
    id: 7,
    puntaje: 7,
    categoria: "animation",
    etiqueta: { es: "Cortometraje animado", en: "Animated Short Film" },
    titulo: { es: "Título del cortometraje", en: "Short film title" },
    fecha: { es: "Trabajado en Mes Año", en: "Worked on in Month Year" },
    fechaISO: "2027-01",
    programas: { es: ["Clip Studio Paint", "Premiere Pro"], en: ["Clip Studio Paint", "Premiere Pro"] },
    thumbnail: "assets/img/Portadas/Animaciones/portada.png",
    mediaUrl: "assets/video/cortometraje.mp4",
    galeriaProceso: ["assets/img/ES/Animaciones/proceso.png"],
    resumen: { es: "", en: "" },
    tipoContenido: "galeria",
    chips: { es: ["Animación", "Cortometraje"], en: ["Animation", "Short film"] },
    detalles: { es: "", en: "" }
  },

  {
    id: 8,
    puntaje: 6,
    categoria: "storyboard",
    etiqueta: { es: "Storyboard", en: "Storyboard" },
    titulo: { es: "Título del storyboard", en: "Storyboard title" },
    fecha: { es: "Trabajado en Mes Año", en: "Worked on in Month Year" },
    fechaISO: "2027-01",
    programas: { es: ["Clip Studio Paint"], en: ["Clip Studio Paint"] },
    thumbnail: "assets/img/Portadas/Storyboards/portada.png",
    galeria: ["assets/img/ES/Storyboards/lamina-1.png", "assets/img/ES/Storyboards/lamina-2.png"],
    guionTexto: { es: "INT. LUGAR - DÍA\n\nDescripción de la escena.", en: "INT. PLACE - DAY\n\nScene description." },
    resumen: { es: "", en: "" },
    tipoContenido: "galeria",
    chips: { es: ["Storyboard", "Guion"], en: ["Storyboard", "Script"] },
    detalles: { es: "", en: "" }
  },
*/