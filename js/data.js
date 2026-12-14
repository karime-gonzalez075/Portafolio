// CONFIGURACIÓN DE CONTACTO
const configuracionContacto = {
  endpointEnvio: "https://formsubmit.co/ajax/karidash2002@gmail.com"
};

// REDES SOCIALES
const perfilesProfesionales = [
  { nombre: "Sketchfab", desc: { es: "Modelos 3D interactivos", en: "Interactive 3D models" }, url: "https://sketchfab.com/Karidream075", excluirEn: ["contacto"] },
  { nombre: "Itch.io", desc: { es: "Videojuegos y demos jugables", en: "Games and playable builds" }, url: "https://karidream075.itch.io", excluirEn: ["contacto"] },
  { nombre: "YouTube", desc: { es: "Animaciones y vídeos", en: "Animations & videos" }, url: "https://youtube.com/@Karidream075", excluirEn: ["contacto"] },
  { nombre: "Instagram", desc: { es: "Ilustraciones y arte", en: "Illustrations & art" }, url: "https://instagram.com/Karidream075" },
  { nombre: "Twitter / X", desc: { es: "WIPs y comisiones", en: "WIPs & commissions" }, url: "https://x.com/Karidream075" },
  { nombre: "Tumblr", desc: { es: "Curiosidades, P&R", en: "Curiosities, Q&A" }, url: "https://karidream075.tumblr.com" },
  { nombre: "Twitch", desc: { es: "Directos de arte y juegos", en: "Art and games livestreams" }, url: "https://www.twitch.tv/ticcikali", excluirEn: ["contacto"]}
];


// HABILIDADES BLANDAS
const habilidadesBlandas = [
  {
    titulo: { es: "Creatividad", en: "Creativity" },
    desc: {
      es: "Generar ideas originales, explorar conceptos y encontrar soluciones visuales y narrativas.",
      en: "Generate original ideas, explore concepts, and find visual and narrative solutions."
    }
  },
  {
    titulo: { es: "Autonomía y responsabilidad", en: "Autonomy & Responsibility" },
    desc: {
      es: "Capacidad para gestionar proyectos, cumplir con plazos y mantener la calidad del trabajo.",
      en: "Ability to manage projects, meet deadlines, and maintain work quality."
    }
  },
  {
    titulo: { es: "Adaptabilidad y Feedback", en: "Adaptability & Feedback" },
    desc: {
      es: "Capacidad para adaptarme a cambios, ajustarme a distintos estilos y herramientas.",
      en: "Ability to adapt to changes, adjust to different styles and tools."
    }
  },
  {
    titulo: { es: "Aprendizaje Continuo", en: "Continuous Learning" },
    desc: {
      es: "Compromiso por explorar nuevas herramientas, técnicas y la actualización de conocimientos.",
      en: "Commitment to exploring new tools, techniques and staying updated with knowledge."
    }
  },
  {
    titulo: { es: "Trabajo colaborativo", en: "Collaborative Work" },
    desc: {
      es: "Disposición para compartir responsabilidades, aportar ideas y construir soluciones en equipo.",
      en: "Willingness to share responsibilities, contribute ideas, and build solutions as a team."
    }
  }
];


// HABILIDADES TÉCNICAS
const habilidadesTecnicas = [
  {
    area: { es: "Motores, código y desarrollo", en: "Engines, code & development" },
    items: ["Unity", "HTML5", "CSS3", "JavaScript", "Python", "GitHub", "Visual Studio Code" ]
  },
  {
    area: { es: "Modelado 3D", en: "3D Modeling" },
    items: ["Maya 3D", "Mudbox", "Substance Painter", "Sketchfab", { es: "Modelado y Retopología", en: "Modeling & Retopology" }]
  },
  {
    area: { es: "Ilustración y animación", en: "Illustration & animation" },
    items: ["Clip Studio", "Adobe Photoshop", "Adobe Illustrator", "Adobe Animate", { es: "Guiones y Storyboards", en: "Scripts & Storyboards" }]
  },
  {
    area: { es: "Edición audiovisual", en: "Audiovisual editing" },
    items: ["Adobe After Effects", "Adobe Premiere", "Adobe Audition"]
  }
];

// CV: ESTUDIOS, EXPERIENCIA Y DIPLOMADOS
const cvEstudios = [
  {
    periodo: { es: "En curso (Enero 2020 – Presente)", en: "In Progress (January 2020 – Present)" },
    titulo: { es: "Ingeniería en Multimedia", en: "Multimedia Engineering" },
    organizacion: { es: "Universidad Militar Nueva Granada", en: "Nueva Granada Military University" },
    descripcion: {
      es: "Formación interdisciplinaria con bases sólidas en ingeniería, informática y diseño, capacitado para crear y gestionar soluciones interactivas y tecnológicas.",
      en: "Interdisciplinary training with solid foundations in engineering, computer science, and design, equipped to create and manage interactive and technological solutions."
    }
  },
  {
    periodo: { es: "Titulado (Enero 2018 – Noviembre 2019)", en: "Graduated (January 2018 – November 2019)" },
    titulo: { es: "Técnico en Diseño e Integración Multimedia", en: "Technician in Multimedia Design & Integration" },
    organizacion: { es: "SENA: Servicio Nacional de Aprendizaje", en: "SENA: National Learning Service" },
    descripcion: {
      es: "Capacitado para planear, crear y ensamblar piezas visuales, sonoras e interactivas para medios digitales y audiovisuales.",
      en: "Trained to plan, create, and assemble visual, sound, and interactive pieces for digital and audiovisual media."
    }
  }
];

const cvExperiencia = [
  {
    periodo: { es: "Actual", en: "Current" },
    titulo: { es: "Artista Digital Independiente", en: "Independent Digital Artist" },
    organizacion: { es: "Comisiones & Proyectos Creativos", en: "Commissions & Creative Projects" },
    descripcion: {
      es: "Creación de ilustraciones y animaciones personalizadas por encargo para clientes particulares, cumpliendo plazos de entrega y adaptación a distintos estilos visuales según los requerimientos del cliente.",
      en: "Creation of customized illustrations and animations for private clients, meeting delivery deadlines and adapting to different visual styles based on client requirements."
    }
  },
  {
    periodo: { es: "2026-2", en: "2026-2" },
    titulo: { es: "Desarrolladora principal de Videojuego / UI", en: "Lead Video Game Developer / UI" },
    organizacion: { es: "Proyecto Académico 'La Leyenda del Sombrerón'", en: "Academic Project 'The Legend of the Sombrerón'" },
    descripcion: {
      es: "Participación integral en el ciclo de desarrollo de un videojuego 3D en Unity (URP) inspirado en el folclor colombiano: integración de mecánicas, efectos VFX e interfaz UI",
      en: "Full participation in the development cycle of a 3D video game in Unity (URP) inspired by Colombian folklore: integration of mechanics, VFX effects, and UI."
    }
  }
];

const cvDiplomados = [
  {
    periodo: { es: "2026 / duración de 6.0 créditos ECTS", en: "2026 / duration of 6.0 ECTS credits" },
    titulo: { es: "Diplomado en Creación y Producción de Cómics y Novelas Gráficas", en: "Diploma in Creation and Production of Comics and Graphic Novels" },
    organizacion: { es: "Universidad de Salamanca y la Fundación UVirtual", en: "University of Salamanca and the UVirtual Foundation" },
    descripcion: {
      es: "Se aprendió la combinación narrativa escrita, arte secuencial y diseño editorial para llevar una historia desde una idea inicial hasta una obra lista para leer o publicar",
      en: "Learned the combination of written narrative, sequential art, and editorial design to take a story from an initial idea to a work ready to read or publish."
    }
  }
];


// CARRUSEL DE IMAGENES
const ejemplosComisiones = [
  {
    imagen: "assets/img/Comision1.jpg",
    titulo: { es: "Tabla Base por personaje", en: "Base Rate per Character" },
  },
  {
    imagen: "assets/img/Comision1.jpg",
    titulo: { es: "Ilustración de Personaje a Color", en: "Full Color Character Illustration" },
  },
  {
    imagen: "assets/img/Comision1.jpg",
    titulo: { es: "Character Sheet de Referencia", en: "Reference Character Sheet" },
  },
  {
    imagen: "assets/img/emotes-1.webp",
    titulo: { es: "Pack de 3 Emotes para Stream", en: "3-Emote Stream Pack" },

  },
  {
    imagen: "assets/img/chibi-1.webp",
    titulo: { es: "Ilustración Chibi Full Color", en: "Full Color Chibi Illustration" },
  }
];


// TABLA DE PRECIOS
const tablaPrecios = [
  {
    servicio: { es: "Diseño de personajes", en: "Character Design" },
    incluye: {
      es: "Exploración de concepto, silueta/vestuario y propuesta final de personaje.",
      en: "Concept exploration, silhouette/outfit, and final character proposal."
    },
    tiempo: { es: "10 – 20 días", en: "10 – 20 days" },
    precio: "$40 USD"
  },
  {
    servicio: { es: "Ilustración de personajes", en: "Character Illustration" },
    incluye: {
      es: "Ilustración de personaje a todo color con iluminación, pose y acabado.",
      en: "Full-color character illustration with lighting, pose, and finish."
    },
    tiempo: { es: "20 – 30 días", en: "20 – 30 days" },
    precio: "$45 USD"
  },
  {
    servicio: { es: "Ficha de personaje", en: "Character Sheet" },
    incluye: {
      es: "Vistas principales, 6 expresiones, paleta de color y notas de diseño.",
      en: "Main views, 6 expressions, color palette, and design notes."
    },
    tiempo: { es: "15 – 30 días", en: "15 – 30 days" },
    precio: "$55 USD"
  },
  {
    servicio: { es: "Emoticon Pack (3 emotes)", en: "Emoticon Pack (3 emotes)" },
    incluye: {
      es: "3 emoticones en PNG transparente",
      en: "3 emotes in transparent PNG"
    },
    tiempo: { es: "5 – 10 días", en: "5 – 10 days" },
    precio: "$25 USD"
  },
  {
    servicio: { es: "Ilustraciones Chibi", en: "Chibi Illustration" },
    incluye: {
      es: "Personaje chibi a todo color con sombreado y fondo simple o transparente.",
      en: "Full-color chibi character with shading and simple or transparent background."
    },
    tiempo: { es: "3 – 7 días", en: "3 – 7 days" },
    precio: "$20 USD"
  }
];

// MÉTODOS DE PAGO
const metodosPago = [
  {
    titulo: { es: "Nequi / Bre-B (Colombia)", en: "Nequi / Bre-B (Colombia)" },
    desc: {
      es: "Transferencia electrónica directa e inmediata a nivel nacional en pesos colombianos (COP). Datos por mensaje directo; se requiere comprobante para confirmar.",
      en: "Direct, immediate nationwide electronic transfer in Colombian pesos (COP). Details are shared by direct message; proof of payment is required to confirm."
    },
    nota: { es: "Solo pagos locales - COP", en: "Local payments only - COP" }
  },
  {
    titulo: { es: "BBVA / Bre-B (Colombia)", en: "BBVA / Bre-B (Colombia)" },
    desc: {
      es: "Transferencia bancaria o llave Bre-B a cuenta BBVA en pesos colombianos (COP). Datos entregados en privado tras aprobar el pedido; requiere comprobante.",
      en: "Bank transfer or Bre-B key to a BBVA account in Colombian pesos (COP). Details are provided privately once the order is approved; proof of payment is required."
    },
    nota: { es: "Solo pagos locales - COP", en: "Local transfers - COP" }
  },
  {
    titulo: { es: "PayPal", en: "PayPal" },
    desc: {
      es: "Disponible para comisiones internacionales en dólares estadounidenses (USD). El enlace o factura se coordina en privado tras aprobar el pedido.",
      en: "Available for international commissions in US dollars (USD). The link or invoice is arranged privately once the order is approved."
    },
    nota: { es: "Internacional - USD", en: "International - USD" }
  }
];