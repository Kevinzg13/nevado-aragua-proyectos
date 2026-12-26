export const ORG_INFO = {
  name: 'Misión Nevado Aragua',
  handle: '@nevadoaragua',
  slogan: 'La capacidad de amar es infinita',
  coordinator: 'Francisco Mijares',
  phone: '0412-5078738',
  officialUrl: 'https://misionnevado.gob.ve/',
  instagramUrl: 'https://www.instagram.com/nevadoaragua/',
  values: [
    'Amor sin condición',
    'Solidaridad',
    'Dignidad animal',
    'Patria que acaricia',
  ],
  vertices: [
    {
      num: '01',
      title: 'Unidos por la defensa de la vida',
      desc: 'Activación de comités de protección animal en circuitos comunales y comunas para acompañar proyectos de bienestar.',
    },
    {
      num: '02',
      title: 'Conciencia y cultura animalista',
      desc: 'Formación técnica y operativa para médicos veterinarios, auxiliares, voceros y voluntarios animalistas.',
    },
    {
      num: '03',
      title: 'Protección y salud integral',
      desc: 'Plan Nacional de Vacunación y Esterilización, fortalecimiento de centros veterinarios, consultorios y albergues.',
    },
    {
      num: '04',
      title: 'Cuidados productivos',
      desc: 'Emprendimientos y redes productivas gestionados por voluntarios, además de acceso solidario en Tinjacá.',
    },
    {
      num: '05',
      title: 'Defensa animal',
      desc: 'Articulación institucional con poderes del Estado, cuerpos policiales, escuelas, alcaldías y gobernaciones.',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'videos',
    route: '#/videos',
    title: 'Estrategia y Producción de Videos',
    shortTag: 'Prioridad 1 · Activo',
    tagTone: 'accent',
    status: 'En producción',
    image: './assets/proyecto-videos.jpg',
    imageAlt: 'Equipo grabando un Reel en formato vertical durante una jornada veterinaria',
    summary:
      'Centro completo para planificar, guionar, grabar y publicar los Reels de @nevadoaragua alineados con la identidad de Misión Nevado.',
    highlights: [
      '4 pilares de contenido ligados a los 5 vértices oficiales',
      'Programación semanal lista (Reels + historias diarias)',
      '4 guiones completos segundo a segundo con copies y hashtags',
      'Tablero de producción y checklist de grabación guardados',
    ],
    ctaLabel: 'Entrar al proyecto de Videos',
  },
  {
    id: 'adopcion',
    route: '#/adopcion',
    title: 'Programa de Adopción Responsable',
    shortTag: 'Proyecto 2 · Activo',
    tagTone: 'green',
    status: 'Listo para cargar casos',
    image: './assets/proyecto-adopcion.jpg',
    imageAlt: 'Cachorro mestizo y gatito atigrado listos para una adopción responsable',
    summary:
      'Sistema organizado para dar visibilidad a perros y gatos rescatados, estandarizar entrevistas y promover adopciones seguras en Aragua.',
    highlights: [
      'Protocolo de 5 pasos desde el contacto hasta el seguimiento',
      'Plantillas de fichas filtrables + formulario para nuevos casos',
      'Copy automático listo para publicar cada peludito en Instagram',
      'Checklist de adopción responsable copiable para WhatsApp/DM',
    ],
    ctaLabel: 'Entrar al programa de Adopción',
  },
  {
    id: 'rutas',
    route: '#/rutas',
    title: 'Rutas Fijas y Jornadas en Aragua',
    shortTag: 'Operativo semanal',
    tagTone: 'green',
    status: 'Rutas documentadas',
    image: './assets/proyecto-rutas.jpg',
    imageAlt: 'Jornada comunitaria veterinaria gratuita en plaza pública',
    summary:
      'Concentra los puntos fijos de atención veterinaria gratuita en Aragua, la lista de insumos y anuncios listos para compartir.',
    highlights: [
      'Puntos reportados en Mario Briceño Iragorry, Arsenal y FLA',
      'Plantilla lista para anunciar jornadas en historias y grupos',
      'Checklist operativo de logística e insumos antes de salir',
      'Contacto directo con la coordinación regional de Aragua',
    ],
    ctaLabel: 'Ver Rutas y Jornadas',
  },
  {
    id: 'educacion',
    route: '#/educacion',
    title: 'Educación, Formación y Defensa Animal',
    shortTag: 'Líneas permanentes',
    tagTone: 'gold',
    status: 'Planificado',
    image: './assets/proyecto-educacion.jpg',
    imageAlt: 'Educadora enseñando a niños y jóvenes el cuidado respetuoso de un perro',
    summary:
      'Reúne los programas educativos, nutricionales y de protección jurídica para convertirlos en cápsulas y actividades comunitarias.',
    highlights: [
      '«Nevado va a la escuela» y talleres de tenencia responsable',
      '«Nevado Gourmet» (nutrición alternativa) y red Tinjacá',
      'Preservación histórica de la raza Mucuchíes',
      'Guía de atención a denuncias y cómo sumarse como voluntario',
    ],
    ctaLabel: 'Explorar Educación y Defensa',
  },
];

export const VIDEO_PILLARS = [
  {
    pct: '35%',
    title: 'Servicio y rutas fijas',
    vertice: 'Protección y salud integral',
    desc: 'Anuncios claros de dónde, cuándo y qué servicios gratuitos habrá en Aragua. Genera el mayor número de guardados y compartidos.',
    example: 'Ejemplo: «¿Necesitas vacunar a tu perro gratis esta semana en Aragua?»',
  },
  {
    pct: '25%',
    title: 'Impacto real y rescates',
    vertice: 'Unidos por la defensa de la vida',
    desc: 'Resúmenes cortos de jornadas (cifras, rostros, veterinarios) y recuperaciones reales que construyen confianza y emoción.',
    example: 'Ejemplo: «Más de 100 animales atendidos en Santiago Mariño en un día».',
  },
  {
    pct: '20%',
    title: 'Adopción responsable',
    vertice: 'Protección y hogar digno',
    desc: 'Videos de 15 a 25 segundos dedicados a un peludito: su historia, energía y cómo postularse para adoptarlo.',
    example: 'Ejemplo: «Este cachorrito busca familia en Aragua — comenta ADOPTAR».',
  },
  {
    pct: '20%',
    title: 'Educación y defensa',
    vertice: 'Conciencia y cultura animalista',
    desc: 'Cápsulas rápidas sobre cuidado diario, Nevado Gourmet, prevención (parásitos, calor, pirotecnia) y denuncia de maltrato.',
    example: 'Ejemplo: «3 cuidados clave antes y después de esterilizar a tu mascota».',
  },
];

export const WEEKLY_SCHEDULE = [
  {
    day: 'Lunes',
    format: 'Historia + anuncio',
    time: '7:30 – 8:30 a. m.',
    pillar: 'Servicio',
    title: 'Arranque de rutas fijas',
    desc: 'Recordatorio de la jornada en Base de Misiones Arsenal y Francisco Linares Alcántara con sticker de ubicación.',
  },
  {
    day: 'Martes',
    format: 'Reel (25–35 s)',
    time: '6:00 – 7:30 p. m.',
    pillar: 'Impacto real',
    title: 'Resumen o rescate del equipo',
    desc: 'Clips dinámicos de la jornada más reciente en Aragua con subtítulos grandes y cifras reales.',
  },
  {
    day: 'Miércoles',
    format: 'Historias (3 láminas)',
    time: '12:00 – 2:00 p. m.',
    pillar: 'Comunidad',
    title: 'Encuesta + tips rápidos',
    desc: 'Pregunta interactiva sobre dudas veterinarias frecuentes para elegir el tema del Reel educativo.',
  },
  {
    day: 'Jueves',
    format: 'Reel (20–30 s)',
    time: '6:30 – 8:00 p. m.',
    pillar: 'Educación',
    title: 'Cápsula práctica de cuidado',
    desc: 'Un solo consejo útil (vacunación, desparasitación, alimentación o bienestar ante pirotecnia).',
  },
  {
    day: 'Viernes',
    format: 'Historias + DM',
    time: '11:00 a. m. – 1:00 p. m.',
    pillar: 'Servicio',
    title: 'Agenda del fin de semana',
    desc: 'Publicar puntos confirmados, horarios, requisitos e insumos que pueden donar los vecinos.',
  },
  {
    day: 'Sábado',
    format: 'Reel (15–25 s)',
    time: '10:00 a. m. – 12:00 p. m.',
    pillar: 'Adopción',
    title: 'Peludito en busca de hogar',
    desc: 'Presentación cercana y luminosa de un perro o gato listo para adopción responsable.',
  },
  {
    day: 'Domingo',
    format: 'Carrusel o Historia',
    time: '5:00 – 7:00 p. m.',
    pillar: 'Comunidad',
    title: 'Balance y agradecimiento',
    desc: 'Fotos del equipo, voluntarios y aliados comunales con llamada a sumarse como misionero.',
  },
];

export const VIDEO_SCRIPTS = [
  {
    id: 'guion-ruta',
    title: '¿Necesitas atención veterinaria gratis en Aragua?',
    pillar: 'Servicio y rutas fijas',
    duration: '28 segundos',
    format: 'Reel vertical 9:16',
    coverText: 'ATENCIÓN GRATIS EN ARAGUA',
    goal: 'Guardados y compartidos locales',
    music: 'Instrumental alegre, volumen bajo (15%) detrás de la voz.',
    scenes: [
      {
        time: '0:00–0:03',
        shot: 'Plano medio de un perro feliz siendo acariciado en una jornada + acercamiento rápido.',
        audio: '«¿Sabías que puedes llevar a tu mascota a atención veterinaria gratuita esta semana en Aragua?»',
        overlay: 'ATENCIÓN GRATIS EN ARAGUA 🐾',
      },
      {
        time: '0:03–0:11',
        shot: 'Tres cortes rápidos (2.5 s cada uno): vacuna, revisión clínica y mascota tranquila.',
        audio: '«En Misión Nevado Aragua realizamos consultas, vacunación antirrábica, curas y orientación para proteger a tu familia.»',
        overlay: 'Consultas · Vacunas · Orientación',
      },
      {
        time: '0:11–0:22',
        shot: 'Placa limpia en pantalla sobre video suave del punto comunitario.',
        audio: '«Toma nota de las rutas fijas: lunes en Base de Misiones Arsenal y Francisco Linares Alcántara; martes y jueves en la Comuna El Sol Nace por el Esequibo desde las 9 de la mañana.»',
        overlay: 'Lunes: Arsenal y FLA\nMar y Jue: Comuna El Sol Nace (9 a. m.)',
      },
      {
        time: '0:22–0:28',
        shot: 'Voluntario sonriendo junto a una mascota mirando a cámara.',
        audio: '«Guarda este video y compártelo con un vecino que lo necesite. ¡La capacidad de amar es infinita!»',
        overlay: 'GUÁRDALO Y COMPÁRTELO\n@nevadoaragua',
      },
    ],
    caption: `¿Necesitas atención veterinaria gratuita en Aragua? 🐾\n\nAquí tienes nuestras rutas fijas de atención comunitaria:\n• Lunes: Base de Misiones Arsenal\n• Lunes: Francisco Linares Alcántara (al lado del ambulatorio Francisco de Miranda)\n• Martes y jueves (desde las 9:00 a. m.): Comuna El Sol Nace por el Esequibo, Mario Briceño Iragorry\n\nRecomendación: lleva a tu perro con correa y a tu gato en kennel o bolso seguro.\nConfirma el horario exacto del día en nuestras historias antes de salir.\n\n«La capacidad de amar es infinita.»`,
    hashtags: '#MisionNevado #NevadoAragua #Aragua #Maracay #MarioBricenoIragorry #FranciscoLinaresAlcantara #BienestarAnimal #ProteccionAnimalVenezuela',
  },
  {
    id: 'guion-impacto',
    title: 'Así vivimos una jornada de protección animal',
    pillar: 'Impacto real y rescates',
    duration: '32 segundos',
    format: 'Reel vertical 9:16',
    coverText: 'UN DÍA CON NEVADO ARAGUA',
    goal: 'Alcance y confianza comunitaria',
    music: 'Emotiva y ascendente, con ritmo medio en las transiciones.',
    scenes: [
      {
        time: '0:00–0:03',
        shot: 'Toma en movimiento llegando al operativo con mesas, carpas y voluntarios.',
        audio: '«Esto pasa cuando una comunidad entera se une por quienes no tienen voz.»',
        overlay: 'ASÍ SE VIVE UNA JORNADA',
      },
      {
        time: '0:03–0:14',
        shot: 'Cortes de 2 segundos: preparación de vacunas, manos examinando, niño abrazando a su perro.',
        audio: '«Desde temprano nuestros médicos veterinarios, estudiantes y voluntarios salen a atender a cada perro y gato que llega.»',
        overlay: 'Equipo médico + voluntarios',
      },
      {
        time: '0:14–0:25',
        shot: 'Foto/clip con contador animado o texto grande de cifras reales de la jornada.',
        audio: '«En esta jornada atendimos a [NÚMERO] animales, aplicamos [NÚMERO] vacunas y seguimos sumando esterilizaciones y cuidados gratuitos en [MUNICIPIO].»',
        overlay: '[NÚMERO] animales atendidos\n[MUNICIPIO] · Aragua',
      },
      {
        time: '0:25–0:32',
        shot: 'Foto grupal o saludo del equipo con una mascota sana.',
        audio: '«Gracias a cada familia por confiar en nuestro trabajo. Comenta desde qué sector de Aragua te gustaría ver la próxima jornada.»',
        overlay: '¿A qué sector vamos ahora?\nComenta 👇',
      },
    ],
    caption: `Así se construye el bienestar animal en equipo. ❤️🐾\n\nEn nuestra última jornada en [MUNICIPIO] logramos:\n• [NÚMERO] animales atendidos\n• [NÚMERO] vacunas aplicadas\n• [NÚMERO] consultas y curas realizadas\n\nGracias a los médicos veterinarios, estudiantes, comunas y voluntarios que hacen posible cada operativo.\n\n¿En qué comunidad de Aragua te gustaría ver la próxima jornada? Te leemos en comentarios.`,
    hashtags: '#MisionNevado #NevadoAragua #Aragua #JornadaVeterinaria #ProteccionAnimal #VoluntariadoAragua #AmorSinCondicion',
  },
  {
    id: 'guion-adopcion',
    title: 'Plantilla: Presenta a un peludito en adopción',
    pillar: 'Adopción responsable',
    duration: '20 segundos',
    format: 'Reel vertical 9:16',
    coverText: '¿LE DAS UN HOGAR?',
    goal: 'Mensajes directos y adopciones',
    music: 'Acústica tierna y luminosa.',
    scenes: [
      {
        time: '0:00–0:03',
        shot: 'Primer plano del animal mirando directo a cámara con luz natural.',
        audio: '«Detente un segundo: [NOMBRE] está buscando su familia definitiva en Aragua.»',
        overlay: 'HOLA, SOY [NOMBRE] 🤍',
      },
      {
        time: '0:03–0:12',
        shot: 'Dos o tres clips jugando, caminando tranquilo o recibiendo cariño.',
        audio: '«Tiene [EDAD], es súper [PERSONALIDAD] y ya cuenta con [VACUNAS/DESPARASITACIÓN]. Solo le falta un hogar lleno de amor.»',
        overlay: '[EDAD] · [PERSONALIDAD]\n[ESTADO DE SALUD]',
      },
      {
        time: '0:12–0:20',
        shot: 'Toma tranquila del animal junto a un voluntario.',
        audio: '«Si puedes cuidarlo toda la vida, comenta ADOPTAR o escríbenos por mensaje directo. Y si no puedes adoptar, compártelo para que llegue a su familia.»',
        overlay: 'Comenta: ADOPTAR\nO comparte este Reel',
      },
    ],
    caption: `✨ [NOMBRE] busca una familia responsable en Aragua.\n\n• Especie: [Perro / Gato]\n• Edad aproximada: [EDAD]\n• Personalidad: [Juguetón / Tranquilo / Afectuoso]\n• Salud: [Vacunado / Desparasitado / Esterilizado]\n• Ubicación: [Municipio, Aragua]\n\nRequisitos de adopción responsable:\n1. Compromiso de cuidado y alimentación.\n2. Espacio seguro en casa.\n3. Entrevista breve y seguimiento post-adopción.\n\nComenta "ADOPTAR" o escríbenos al DM para iniciar el proceso. Si no puedes adoptar, compartirlo ya lo acerca a su hogar.`,
    hashtags: '#AdopcionResponsable #AdoptaNoCompres #MisionNevado #NevadoAragua #Aragua #Maracay #PerrosEnAdopcion #GatosEnAdopcion',
  },
  {
    id: 'guion-educativo',
    title: '3 cuidados básicos que salvan vidas en casa',
    pillar: 'Educación y cultura animalista',
    duration: '30 segundos',
    format: 'Reel vertical 9:16',
    coverText: '3 CUIDADOS QUE SALVAN VIDAS',
    goal: 'Guardados y autoridad educativa',
    music: 'Suave y moderna con beats sutiles para cada número.',
    scenes: [
      {
        time: '0:00–0:03',
        shot: 'Médico veterinario o vocero mirando directo a cámara, buena luz.',
        audio: '«Tres cuidados sencillos que alargan la vida de tu perro o gato — y muchos olvidan.»',
        overlay: '3 CUIDADOS CLAVE',
      },
      {
        time: '0:03–0:11',
        shot: 'Plano de mascota recibiendo vacuna o carnet.',
        audio: '«Uno: mantén al día la vacuna antirrábica y sus desparasitaciones. Protege a tu mascota y a toda tu familia.»',
        overlay: '1. Vacunación y desparasitación al día',
      },
      {
        time: '0:11–0:19',
        shot: 'Toma de agua fresca / espacio fresco con sombra.',
        audio: '«Dos: agua fresca todo el día y sombra, sobre todo con el calor de Aragua. Nunca los dejes amarrados al sol.»',
        overlay: '2. Agua fresca y sombra siempre',
      },
      {
        time: '0:19–0:26',
        shot: 'Mascota tranquila descansando tras consulta.',
        audio: '«Tres: esteriliza a tiempo. Evita enfermedades graves y reduce el abandono en las calles.»',
        overlay: '3. Esterilización ética',
      },
      {
        time: '0:26–0:30',
        shot: 'Cierre con sonrisa o logo en pantalla.',
        audio: '«Guarda este Reel para recordarlo y síguenos en @nevadoaragua para más consejos.»',
        overlay: 'GUÁRDALO · @nevadoaragua',
      },
    ],
    caption: `Tres cuidados sencillos hacen toda la diferencia en la vida de tu compañero. 🐶🐱\n\n1. Vacunación antirrábica y desparasitación al día.\n2. Agua limpia y sombra permanente (clave en el clima de Aragua).\n3. Esterilización responsable: más salud y menos abandono.\n\n¿Sobre qué otro tema te gustaría un video corto? Escríbenos tu pregunta en comentarios.`,
    hashtags: '#TenenciaResponsable #CuidadoAnimal #MisionNevado #NevadoAragua #Aragua #SaludAnimal #MascotasVenezuela',
  },
];

export const DEFAULT_PIPELINE = [
  { id: 'vid-1', title: 'Rutas fijas de atención en Aragua', pillar: 'Servicio', day: 'Lunes / Martes', status: 'Guion listo' },
  { id: 'vid-2', title: 'Resumen operativo Santiago Mariño', pillar: 'Impacto real', day: 'Martes', status: 'Idea' },
  { id: 'vid-3', title: 'Ficha en video: primer peludito en adopción', pillar: 'Adopción', day: 'Sábado', status: 'Idea' },
  { id: 'vid-4', title: '3 cuidados básicos que salvan vidas', pillar: 'Educación', day: 'Jueves', status: 'Guion listo' },
  { id: 'vid-5', title: 'Cómo actuar y denunciar maltrato animal', pillar: 'Educación', day: 'Jueves (S2)', status: 'Idea' },
  { id: 'vid-6', title: 'Nutrición alternativa con Nevado Gourmet', pillar: 'Educación', day: 'Jueves (S3)', status: 'Idea' },
];

export const PIPELINE_STATUSES = [
  'Idea',
  'Guion listo',
  'En grabación',
  'En edición',
  'Publicado',
];

export const RECORDING_CHECKLIST = [
  {
    id: 'rec-format',
    title: 'Formato vertical 9:16 y buena resolución',
    desc: 'Graba siempre en vertical (1080p a 30 fps) para que llene toda la pantalla de Reels e Historias.',
  },
  {
    id: 'rec-lens',
    title: 'Limpiar el lente del teléfono antes de grabar',
    desc: 'Un paño rápido elimina el brillo borroso y mejora de inmediato la calidad del video.',
  },
  {
    id: 'rec-light',
    title: 'Grabar con luz natural de frente',
    desc: 'Evita contraluz; ubica a la mascota y al vocero mirando hacia la luz o bajo sombra luminosa.',
  },
  {
    id: 'rec-audio',
    title: 'Audio claro sin viento fuerte',
    desc: 'Acércate al hablar o usa micrófono de solapa; verifica que la música nunca tape la voz.',
  },
  {
    id: 'rec-safe',
    title: 'Zonas seguras para subtítulos',
    desc: 'No pongas texto muy abajo ni pegado al borde derecho donde van los botones de Instagram.',
  },
  {
    id: 'rec-consent',
    title: 'Respeto y bienestar en cámara',
    desc: 'No mostrar heridas explícitas sin aviso; priorizar recuperación, dignidad animal y permiso de menores.',
  },
];

export const DEFAULT_ADOPTION_PETS = [
  {
    id: 'tpl-1',
    name: 'Luna (Plantilla)',
    species: 'Perro',
    age: 'Joven',
    gender: 'Hembra',
    location: 'Maracay, Aragua',
    health: 'Vacunada y desparasitada',
    personality: 'Cariñosa y tranquila',
    story: 'Ficha de ejemplo lista para reemplazar por el nombre, historia real y municipio de una perrita rescatada por el equipo.',
    isTemplate: true,
  },
  {
    id: 'tpl-2',
    name: 'Milo (Plantilla)',
    species: 'Gato',
    age: 'Cachorro',
    gender: 'Macho',
    location: 'Mario Briceño Iragorry',
    health: 'Desparasitado',
    personality: 'Juguetón y curioso',
    story: 'Ficha de ejemplo pensada para gatos rescatados. Al agregar tu caso real puedes copiar el texto listo para Instagram.',
    isTemplate: true,
  },
  {
    id: 'tpl-3',
    name: 'Canela (Plantilla)',
    species: 'Perro',
    age: 'Adulto',
    gender: 'Hembra',
    location: 'Santiago Mariño',
    health: 'Esterilizada y al día',
    personality: 'Dócil y sociable',
    story: 'Ejemplo ideal para destacar adopciones de adultos: suelen adaptarse muy rápido y son excelentes compañeros de hogar.',
    isTemplate: true,
  },
];

export const ADOPTION_STEPS = [
  {
    step: '1',
    title: 'Postulación inicial',
    desc: 'El interesado comenta ADOPTAR o escribe por DM indicando municipio, tipo de vivienda y experiencia previa.',
  },
  {
    step: '2',
    title: 'Entrevista breve',
    desc: 'Conversación rápida por WhatsApp o llamada para validar disposición, tiempo y compatibilidad con el animal.',
  },
  {
    step: '3',
    title: 'Acuerdo de hogar seguro',
    desc: 'Confirmar espacio protegido, agua, alimentación, atención veterinaria y no abandono ni maltrato.',
  },
  {
    step: '4',
    title: 'Entrega responsable',
    desc: 'Coordinar encuentro con ficha de salud (vacunas, desparasitación, esterilización) y fotografía oficial.',
  },
  {
    step: '5',
    title: 'Seguimiento post-adopción',
    desc: 'Escribir a los 7 días, al mes y a los 3 meses. Esos avances sirven además para videos de historias felices.',
  },
];

export const ADOPTION_CHECKLIST = [
  {
    id: 'ado-age',
    title: 'Todos en casa están de acuerdo',
    desc: 'Adoptar es un compromiso de toda la familia por más de 10 años.',
  },
  {
    id: 'ado-space',
    title: 'Espacio seguro y protección',
    desc: 'Cercas, ventanas protegidas (gatos) y zona de sombra y descanso.',
  },
  {
    id: 'ado-food',
    title: 'Alimentación y agua diaria',
    desc: 'Presupuesto o plan estable para alimento y agua limpia todos los días.',
  },
  {
    id: 'ado-vet',
    title: 'Compromiso veterinario y esterilización',
    desc: 'Vacunas anuales, desparasitación y atención ante cualquier emergencia.',
  },
  {
    id: 'ado-follow',
    title: 'Disposición al seguimiento',
    desc: 'Enviar fotos o un breve reporte de adaptación durante las primeras semanas.',
  },
];

export const ARAGUA_ROUTES = [
  {
    id: 'ruta-esequibo',
    municipality: 'Mario Briceño Iragorry',
    place: 'Comuna El Sol Nace por el Esequibo',
    schedule: 'Martes y jueves · desde las 9:00 a. m.',
    services: 'Atención veterinaria general, curas, orientación, desparasitación y vacunación según jornada.',
    note: 'Ruta fija reportada por coordinación regional (MIPPCI, nov 2026). Confirmar novedades del día por historias.',
  },
  {
    id: 'ruta-arsenal',
    municipality: 'Mario Briceño Iragorry',
    place: 'Base de Misiones Arsenal',
    schedule: 'Lunes (jornada fija)',
    services: 'Atención primaria veterinaria, tratamientos básicos y acompañamiento comunitario.',
    note: 'Llevar mascotas con correa o en transportín seguro.',
  },
  {
    id: 'ruta-fla',
    municipality: 'Francisco Linares Alcántara',
    place: 'Al lado del ambulatorio Francisco de Miranda',
    schedule: 'Lunes (despliegue permanente)',
    services: 'Consultas, curas, vacunas y registro para jornadas de esterilización.',
    note: 'Se recomienda llegar temprano para mejor organización de turnos.',
  },
];

export const ROUTE_PREP_CHECKLIST = [
  { id: 'rt-confirm', title: 'Confirmar hora y punto con el equipo', desc: 'Validar si hubo cambio climático o logístico antes de anunciar.' },
  { id: 'rt-supplies', title: 'Inventario de vacunas, gasas y guantes', desc: 'Verificar insumos médicos, jeringas y cajas de desechos.' },
  { id: 'rt-story', title: 'Publicar historia de anuncio 24 h antes', desc: 'Incluir municipio, punto de referencia, horario y qué llevar.' },
  { id: 'rt-camera', title: 'Asignar a una persona para grabar 5 clips cortos', desc: 'Tomas de 5–8 s para armar el Reel resumen al terminar.' },
  { id: 'rt-tally', title: 'Registrar cifras reales al cierre', desc: 'Total de perros, gatos, vacunas, curas y casos de seguimiento.' },
];

export const EDUCATION_PROGRAMS = [
  {
    tag: 'Educación',
    tone: 'green',
    title: 'Nevado va a la escuela',
    desc: 'Talleres educativos con niñas, niños y jóvenes para sembrar respeto, empatía y cultura de tenencia responsable desde la escuela.',
    videoIdea: 'Video corto de una dinámica escolar + 1 frase de un estudiante sobre cómo cuidar a su mascota.',
  },
  {
    tag: 'Nutrición',
    tone: 'accent',
    title: 'Nevado Gourmet',
    desc: 'Formación técnica en nutrición alternativa y saludable para perros y gatos usando ingredientes accesibles.',
    videoIdea: 'Reel tipo receta rápida de 3 pasos con lista de alimentos permitidos y prohibidos.',
  },
  {
    tag: 'Economía solidaria',
    tone: 'gold',
    title: 'Tinjacá',
    desc: 'Espacio para acceder a desparasitantes, vitaminas, collares, correas y accesorios esenciales a bajo costo.',
    videoIdea: 'Recorrido de 20 s mostrando 3 productos básicos y cómo cuidar el presupuesto familiar.',
  },
  {
    tag: 'Patrimonio',
    tone: 'neutral',
    title: 'Preservación Raza Mucuchíes',
    desc: 'Programa estratégico para proteger y fomentar al perro nacional de Venezuela, símbolo histórico de lealtad junto al Libertador.',
    videoIdea: 'Cápsula histórica de 30 s: quién fue Nevado y por qué inspira la misión hoy.',
  },
];
