// Spanish (Español) words for the guide pages. The keys match en.js.
export default {
  code: 'es',
  name: 'Español',
  tag: 'es',
  store: 'mx',

  units: {
    gb: '{n} GB',
    mb: '{n} MB',
    billion: '{n} mil millones',
    tokens: '{n} tokens',
    bits: '{n} bits',
  },

  fit: {
    excellent: 'Encaje excelente',
    good: 'Buen encaje',
    poor: 'Mal encaje',
    wontRun: 'No funciona',
  },

  style: { A: 'Rápido y ligero', B: 'Equilibrado', C: 'El más minucioso' },

  chrome: {
    skipLink: 'Ir al contenido',
    homeLabel: 'Inicio de Witlet',
    home: 'Inicio',
    guides: 'Guías',
    privacy: 'Privacidad',
    support: 'Soporte',
    privacyPolicy: 'Política de privacidad',
    terms: 'Condiciones de uso',
    englishOnly: 'en inglés',
    cta: 'Obtener la app',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    mainNav: 'Principal',
    breadcrumbs: 'Estás aquí',
    languages: 'Esta página en otros idiomas',
    tagline: 'IA privada para el Mac que ya tienes.',
    trademark: 'Mac, macOS, iPhone y iPad son marcas comerciales de Apple Inc.',
    factsTitle: 'Los datos',
    howTitle: 'Cómo hacerlo en Witlet',
    faqTitle: 'Preguntas y respuestas',
    relatedTitle: 'Guías relacionadas',
    allGuides: 'Todas las guías',
    checked: 'Datos comprobados con el catálogo de Witlet el {date}.',
    getTitle: 'Obtén Witlet',
    getText:
      'Se descarga gratis en la App Store. Necesita un Mac con Apple silicon (M1 o posterior) y macOS 14 Sonoma o posterior, o un iPhone o iPad con iOS o iPadOS 17 o posterior. No hay que crear ninguna cuenta.',
    storeCta: 'Ver en la App Store',
    wrongNote: 'Las respuestas vienen de un modelo que funciona en tu dispositivo. Pueden ser incorrectas, así que revisa todo lo importante.',
  },

  notFound: {
    metaTitle: 'Página no encontrada — Witlet',
    description: 'Esta página no existe. Ve a la página de inicio de Witlet o a la lista de guías.',
    title: 'Esta página no está aquí',
    text: 'Puede que la dirección esté mal escrita o que la página se haya movido.',
    home: 'Ir a la página de inicio',
    guides: 'Ver todas las guías',
  },

  home: {
    metaTitle: 'Witlet — chat de IA privado y sin conexión para tu Mac',
    description:
      'Witlet revisa tu Mac, indica qué modelos de IA encajan e instala uno. Chatea sin conexión, pregunta por PDF y más archivos, dicta y úsalo en cualquier app.',
    eyebrow: 'Para Mac, iPhone y iPad',
    title: 'IA privada que funciona en el Mac que ya tienes',
    subtitle:
      'Witlet revisa tu Mac, muestra qué modelos de IA encajan con lo que quieres hacer y configura uno. Tras una descarga, el chat funciona sin conexión y lo que escribes se queda en tu Mac.',
    pointsTitle: 'Qué hace Witlet',
    points: [
      {
        title: 'Elige un modelo que encaja',
        text: 'Antes de que descargues nada, cada modelo recibe una valoración para tu Mac en palabras sencillas, desde «Encaje excelente» hasta «No funciona».',
      },
      {
        title: 'Funciona sin conexión',
        text: 'El modelo se ejecuta en tu Mac. Activa el modo avión y sigue chateando.',
      },
      {
        title: 'Lee tus documentos',
        text: 'Adjunta PDF, archivos de Word, hojas de cálculo y más. Se leen en tu Mac, y las respuestas indican la página de la que proceden.',
      },
      {
        title: 'Encuentra respuestas en tus archivos',
        text: 'Agrega carpetas a la Biblioteca y pregunta sobre todas a la vez. Las respuestas muestran el archivo y el lugar del que proceden.',
      },
      {
        title: 'Toma notas de tus reuniones',
        text: 'Graba una reunión en tu Mac. Al detener la grabación, Witlet escribe un resumen, las decisiones y las tareas pendientes.',
      },
      {
        title: 'Responde desde cualquier app',
        text: 'Selecciona texto y elige «Preguntar a Witlet» en el menú Servicios, o presiona Control-Opción-Comando-Espacio.',
      },
      {
        title: 'Escucha y mira',
        text: 'Dicta un mensaje en tu Mac. Con un modelo que puede ver imágenes, adjunta hasta cuatro.',
      },
      {
        title: 'Tus chats son tuyos',
        text: 'Sin cuenta. Los chats se quedan en tu Mac y puedes exportarlos como texto sin formato, Markdown o PDF.',
      },
    ],
    needsTitle: 'Qué necesitas',
    needs: [
      'Un Mac con Apple silicon (M1 o posterior).',
      'macOS 14 Sonoma o posterior.',
      'Con 8 GB de memoria funcionan los modelos pequeños. Con 16 GB o más se trabaja con más holgura.',
      'O un iPhone o iPad con iOS o iPadOS 17 o posterior.',
    ],
    guidesTitle: 'Guías',
    guidesText: 'Datos y pasos para cada modelo, cantidad de memoria del Mac, tarea, tipo de documento y función.',
    guidesCta: 'Ver todas las guías',
    fullSite:
      'El sitio completo de Witlet, con la política de privacidad, las condiciones y las respuestas de soporte, está en inglés.',
    fullSiteCta: 'Abrir el sitio en inglés',
  },

  directory: {
    metaTitle: 'Guías de Witlet: modelos, Mac, documentos y funciones',
    description:
      'Todas las guías de Witlet en una lista: modelos de IA para Mac, qué encaja con cada cantidad de memoria, tareas, documentos y funciones, con datos y pasos.',
    title: 'Guías de Witlet',
    intro:
      'Cada guía empieza con los datos, luego muestra cómo hacerlo en Witlet y al final responde las preguntas habituales. Los datos de los modelos salen del catálogo que usa la propia app.',
    sections: {
      models: { title: 'Modelos de IA', text: 'Qué necesita cada modelo y en qué Mac encaja.' },
      memory: { title: 'Según la memoria del Mac', text: 'Qué puede ejecutar un Mac con 8, 16, 24, 32 o 64 GB.' },
      use: { title: 'Tareas', text: 'Los seis asistentes integrados en Witlet.' },
      documents: { title: 'Documentos', text: 'Los tipos de archivo que Witlet lee en tu Mac.' },
      features: { title: 'Funciones', text: 'Qué más hace la app y cómo.' },
    },
  },

  model: {
    metaTitle: 'Usar {name} en Mac sin conexión — Witlet',
    description:
      '{name} en Witlet para Mac: {size} de descarga y unos {memory} de memoria en uso. En qué Mac encaja y cómo configurarlo.',
    title: 'Usa {name} en tu Mac, sin conexión',
    intro:
      '{name} es uno de los modelos de IA que Witlet puede descargar y ejecutar en un Mac con Apple silicon. Tras la descarga, responde sin conexión a internet y lo que escribes se queda en tu Mac.',
    introVision: 'Puede ver imágenes, además de leer texto.',
    listLabel: '{name}: descarga de {size}',
    rows: {
      model: 'Modelo',
      type: 'Tipo',
      size: 'Tamaño de la descarga',
      memory: 'Memoria en uso',
      parameters: 'Parámetros',
      bits: 'Bits por peso',
      context: 'Conversación más larga',
      licence: 'Licencia',
      source: 'Origen de los archivos',
      picks: 'Witlet lo marca con estrella para',
    },
    typeText: 'Solo texto',
    typeVision: 'Texto e imágenes',
    memoryValue: 'Unos {memory}, estimados para una conversación larga de uso diario',
    parametersActive: '{total}, de los cuales se usan {active} a la vez',
    licenceAccept: 'Witlet te pide que la aceptes, junto con su política de uso aceptable, antes de la descarga.',
    sourceValue: 'Hugging Face, fijados a una versión concreta y comprobados tras la descarga',
    picksValue: 'Los Mac con {sizes} de memoria',
    picksNone: 'No está entre las opciones con estrella. Aparece en la lista completa de modelos.',
    fitTitle: '¿Qué Mac pueden ejecutar {name}?',
    fitIntro:
      'Estas valoraciones usan la fórmula de memoria de Witlet para un Mac típico de cada tamaño. La app mide tu Mac real y puede bajar una valoración cuando queda poca memoria libre o cuando el chip escribiría más despacio de lo que lees.',
    fitColumns: { memory: 'Memoria del Mac', fit: 'Encaje según la memoria' },
    fitRow: 'Un Mac con {n} GB',
    howTitle: 'Cómo ejecutar {name} en Witlet',
    steps: [
      'Descarga Witlet en la Mac App Store y ábrelo. La configuración revisa el chip, la memoria y el almacenamiento de tu Mac.',
      'Elige el tipo de ayuda que quieres. En la lista de modelos, activa «Detalles técnicos» para ver los nombres reales de los modelos.',
      'Elige {name} e inicia la descarga ({size}). Witlet comprueba los archivos cuando llegan.',
      'Cuando termina la descarga, se abre el chat. A partir de entonces funciona sin conexión.',
      '¿Ya usas Witlet? Abre Ventana ▸ Modelos (Mayúsculas-Comando-M), busca {name} e inicia la descarga. El modelo llega en segundo plano mientras sigues chateando.',
    ],
    faq: {
      memoryQ: '¿Cuánta memoria necesita {name}?',
      memoryA:
        'Witlet calcula unos {memory} durante una conversación larga de uso diario. En un Mac típico, llega a «Buen encaje» o mejor a partir de {n} GB de memoria.',
      sizeQ: '¿Cuánto ocupa la descarga de {name}?',
      sizeA:
        '{size}. Witlet muestra el tamaño antes de empezar, comprueba los archivos cuando llegan y, si la descarga se interrumpe, sigue donde se quedó.',
      picturesQ: '¿Puede ver imágenes {name}?',
      picturesYes:
        'Sí. Adjunta, pega o suelta hasta cuatro imágenes por mensaje. Se reducen en tu Mac y se guardan con el chat.',
      picturesNo:
        'No. Solo lee y escribe texto. Aun así, puede responder preguntas sobre documentos, porque Witlet convierte en texto los PDF, los archivos de Word y las hojas de cálculo en tu Mac. Para imágenes, elige un modelo marcado como «Texto e imágenes».',
      offlineQ: '¿Funciona {name} sin internet?',
      offlineA:
        'Sí, después de la descarga. El modelo se ejecuta en tu Mac, así que el chat sigue funcionando en modo avión.',
    },
  },

  memory: {
    metaTitle: 'Modelos de IA para Mac con {n} GB, sin conexión — Witlet',
    description:
      'Qué ejecuta sin conexión un Mac con {n} GB de memoria: los tres modelos que Witlet marca con estrella, su descarga y cómo encaja todo el catálogo.',
    title: 'Modelos de IA para un Mac con {n} GB de memoria',
    intro:
      'En un Mac con {n} GB de memoria, Witlet calcula que unos {reserved} se quedan para macOS y las apps de uso diario. El resto determina qué modelos de IA funcionan bien. Abajo están los tres modelos que Witlet marca con estrella para este tamaño y, después, todos los que ofrece.',
    listLabel: 'Los Mac con {n} GB de memoria',
    rows: {
      memory: 'Memoria del Mac',
      reserved: 'Reservado para macOS y las apps',
      limit: 'Máximo que puede usar un modelo',
      picks: 'Modelos con estrella',
    },
    about: 'Unos {value}',
    picksTitle: 'Los tres modelos con estrella',
    picksColumns: {
      option: 'Opción',
      model: 'Modelo',
      size: 'Descarga',
      memory: 'Memoria en uso',
      fit: 'Encaje según la memoria',
    },
    allTitle: 'Todos los modelos en un Mac con {n} GB',
    allIntro:
      'Las valoraciones usan la fórmula de memoria de Witlet para un Mac típico de este tamaño. La app mide tu Mac real y puede bajar una valoración cuando queda poca memoria libre o cuando el chip escribiría más despacio de lo que lees.',
    allColumns: { model: 'Modelo', type: 'Tipo', size: 'Descarga', fit: 'Encaje según la memoria' },
    steps: [
      '¿No sabes cuánta memoria tiene tu Mac? Abre el menú Apple y elige «Acerca de este Mac».',
      'Abre Witlet. La configuración lee el chip, la memoria y el almacenamiento, y luego dice en una frase qué puede ejecutar este Mac.',
      'Elige el tipo de ayuda que quieres, luego uno de los modelos con estrella, y descárgalo.',
      'Chatea sin conexión. Para añadir o eliminar un modelo más adelante, abre Ventana ▸ Modelos (Mayúsculas-Comando-M).',
    ],
    faq: {
      pickQ: '¿Qué modelo de IA elijo en un Mac con {n} GB?',
      pickA:
        'Witlet marca tres con estrella. La opción «Rápido y ligero» es {a}; la opción «Equilibrado», {b}; y la opción «El más minucioso», {c}. En la app se describen con palabras sencillas, y sus nombres aparecen cuando «Detalles técnicos» está activado.',
      otherQ: 'Mi Mac tiene otra cantidad de memoria. ¿Qué guía me sirve?',
      otherA:
        'Witlet toma como referencia el mayor de estos tamaños que tenga tu Mac: 8, 16, 24, 32 o 64 GB. Un Mac con 18 GB se trata como uno de 16 GB, y uno con 96 GB, como uno de 64 GB.',
      freezeQ: '¿Puede un modelo dejar bloqueado un Mac con {n} GB?',
      freezeA:
        'Witlet no carga un modelo que necesite más memoria de la que macOS le va a dar, ni más de la que hay libre en ese momento. En su lugar, verás un mensaje claro. Cerrar otras apps puede liberar memoria suficiente cuando el encaje es justo.',
      macsQ: '¿Con qué Mac es compatible Witlet?',
      macsA:
        'Con los Mac con Apple silicon (M1 o posterior) y macOS 14 Sonoma o posterior. Los Mac con Intel no son compatibles. 8 GB de memoria bastan para los modelos pequeños, y con 16 GB o más se trabaja con más holgura.',
    },
  },

  use: {
    rows: {
      assistant: 'Asistente en Witlet',
      purpose: 'Para qué sirve',
      behaviour: 'Cómo responde',
      models: 'Funciona con',
      limits: 'Conviene saber',
    },
    modelsValue: 'Todos los modelos de Witlet. Con cualquiera de ellos se pueden adjuntar documentos.',
    steps: [
      'Durante la configuración, elige «{label}» en el paso «Tu tarea».',
      'Más adelante, empieza un chat nuevo, haz clic en el botón del asistente de la barra de herramientas (Opción-Comando-A) y elige «{label}».',
      'Escribe tu mensaje o díctalo con Mayúsculas-Comando-D. Si la pregunta es sobre un documento, adjúntalo con Mayúsculas-Comando-A.',
      'Desde otra app, selecciona texto, haz clic en él con la tecla Control presionada y elige Servicios ▸ Preguntar a Witlet.',
    ],
    items: {
      write: {
        label: 'Escribir y reescribir',
        metaTitle: 'Asistente de escritura con IA sin conexión para Mac — Witlet',
        description:
          'Escribe y reescribe correos, cartas y publicaciones con un modelo de IA que se ejecuta en tu Mac. Witlet funciona sin conexión y tu texto se queda ahí.',
        title: 'Un asistente de escritura sin conexión para tu Mac',
        intro:
          '«Escribir y reescribir» es uno de los seis asistentes integrados en Witlet. Ayuda con correos, cartas y publicaciones, y se ejecuta en tu Mac, así que los borradores se quedan ahí.',
        purpose: 'Correos, cartas y publicaciones, con tu propia voz',
        behaviour: 'Tiene instrucciones de ser cálido y claro, y de respetar lo que quieres decir y tu voz.',
        limits:
          'Un modelo pequeño en un Mac con 8 GB escribe textos más cortos y sencillos que uno más grande con 16 GB o más.',
        faq: [
          {
            q: '¿Lo que escribo se envía a algún sitio?',
            a: 'No. El modelo se ejecuta en tu Mac y el chat se guarda ahí. Una vez descargado el modelo, puedes escribir sin conexión a internet.',
          },
          {
            q: '¿Respeta mi propia voz?',
            a: 'El asistente tiene instrucciones de respetar lo que quieres decir y tu voz. Lee el resultado antes de enviarlo. Las respuestas pueden ser incorrectas o no sonar como tú.',
          },
          {
            q: '¿Puedo usarlo dentro de Mail o de otra app?',
            a: 'Sí. Selecciona texto en cualquier app, haz clic en él con la tecla Control presionada y elige Servicios ▸ Preguntar a Witlet, o presiona Control-Opción-Comando-Espacio. El panel tiene la acción «Redactar una respuesta».',
          },
        ],
      },
      summarise: {
        label: 'Resumir documentos',
        metaTitle: 'Resumir documentos sin conexión en Mac con IA — Witlet',
        description:
          'Obtén los puntos clave de informes y artículos largos con un modelo de IA en tu Mac. Witlet lee PDF, archivos de Word y hojas de cálculo sin subirlos.',
        title: 'Resume documentos sin conexión en tu Mac',
        intro:
          '«Resumir documentos» es uno de los seis asistentes integrados en Witlet. Adjunta un informe o un artículo y pide los puntos clave. El archivo se lee en tu Mac y no se sube a ningún sitio.',
        purpose: 'Los puntos clave de informes y artículos largos',
        behaviour: 'Tiene instrucciones de resumir con precisión y brevedad, en un lenguaje sencillo.',
        limits:
          'Un documento largo se divide en partes, y al modelo solo llegan las que mejor encajan con cada pregunta. En un Mac con 8 GB, los documentos cortos dan mejor resultado.',
        faq: [
          {
            q: '¿Qué longitud puede tener el documento que resume?',
            a: 'Un mensaje puede llevar hasta tres documentos de hasta 25 MB cada uno. Un documento largo se divide en partes y solo se usan las que mejor encajan con tu pregunta, así que, con un archivo largo, pregunta por un tema cada vez.',
          },
          {
            q: '¿Qué archivos puedo adjuntar?',
            a: 'PDF, también escaneados; Word, RTF, HTML, Markdown, texto sin formato y código; y hojas de cálculo de Excel, CSV y TSV. Los archivos de Numbers y el formato antiguo .xls no se pueden leer.',
          },
          {
            q: '¿Se sube el documento?',
            a: 'No. Witlet lo convierte en texto en tu Mac. El chat guarda ese texto, no el archivo.',
          },
        ],
      },
      study: {
        label: 'Estudiar y explicar',
        metaTitle: 'Asistente de estudio con IA sin conexión para Mac — Witlet',
        description:
          'Recibe explicaciones claras y paso a paso de temas nuevos con un modelo de IA que se ejecuta en tu Mac. Witlet funciona sin conexión, incluso sin señal.',
        title: 'Un asistente de estudio sin conexión para tu Mac',
        intro:
          '«Estudiar y explicar» es uno de los seis asistentes integrados en Witlet. Pídele que te explique un tema paso a paso. Se ejecuta en tu Mac, así que funciona aunque no haya señal.',
        purpose: 'Explicaciones claras y paso a paso de temas nuevos',
        behaviour:
          'Tiene instrucciones de ser un tutor paciente, de explicar paso a paso y de comprobar que lo has entendido.',
        limits:
          'Witlet no es una fuente oficial para exámenes. Comprueba todo lo importante con el material de tu curso.',
        faq: [
          {
            q: '¿Puedo estudiar sin conexión a internet?',
            a: 'Sí. Una vez descargado el modelo, el chat se ejecuta en tu Mac, también en modo avión.',
          },
          {
            q: '¿Puedo preguntar sobre mis apuntes o un capítulo de un libro de texto?',
            a: 'Sí. Adjunta hasta tres documentos por mensaje, por ejemplo un PDF o un archivo de Word. Las respuestas indican la página o la sección de la que proceden.',
          },
          {
            q: '¿Puedo fiarme de las explicaciones?',
            a: 'No a ciegas. Las respuestas proceden de un modelo que se ejecuta en tu Mac y pueden ser incorrectas o incompletas. Comprueba todo lo que te vaya a entrar en un examen.',
          },
        ],
      },
      translate: {
        label: 'Traducir',
        metaTitle: 'Traducir texto sin conexión en Mac con IA — Witlet',
        description:
          'Traduce texto con un modelo de IA que se ejecuta en tu Mac. Witlet funciona sin conexión y no envía nada a ningún servicio de traducción.',
        title: 'Traduce texto sin conexión en tu Mac',
        intro:
          '«Traducir» es uno de los seis asistentes integrados en Witlet. Pega o dicta un texto y pídelo en otro idioma. El modelo se ejecuta en tu Mac, así que el texto no se envía a ningún servicio de traducción.',
        purpose: 'Traducciones naturales entre idiomas',
        behaviour:
          'Tiene instrucciones de traducir con fidelidad y naturalidad, y de dejar los nombres y los números como están.',
        limits:
          'Qué idiomas funcionan bien depende del modelo que hayas elegido. Witlet no indica los idiomas de cada modelo, así que prueba primero con un texto corto.',
        faq: [
          {
            q: '¿Qué idiomas puede traducir?',
            a: 'Depende del modelo. Witlet no publica una lista de idiomas para cada modelo. Prueba con un texto corto que puedas comprobar y, si el resultado es malo, cambia a un modelo más grande.',
          },
          {
            q: '¿Mi texto se envía a un servicio de traducción?',
            a: 'No. El modelo se ejecuta en tu Mac. Tras la descarga, la traducción funciona sin conexión a internet.',
          },
          {
            q: '¿Puede traducir un documento entero?',
            a: 'Puedes adjuntar un documento y pedir partes de él en otro idioma. Un documento largo se divide en partes y en cada pregunta solo se usan algunas, así que Witlet no es una herramienta para traducir un archivo completo página por página.',
          },
        ],
      },
      brainstorm: {
        label: 'Lluvia de ideas y planificación',
        metaTitle: 'Lluvia de ideas y planes con IA sin conexión en Mac — Witlet',
        description:
          'Obtén ideas, nombres, esquemas y planes con un modelo de IA que se ejecuta en tu Mac. Witlet funciona sin conexión y las ideas a medias se quedan ahí.',
        title: 'Lluvia de ideas y planes sin conexión en tu Mac',
        intro:
          '«Lluvia de ideas y planificación» es uno de los seis asistentes integrados en Witlet. Pídele ideas, nombres, esquemas o un plan. Se ejecuta en tu Mac, así que las primeras ideas siguen siendo privadas.',
        purpose: 'Ideas, nombres, esquemas y planes',
        behaviour: 'Tiene instrucciones de ser un compañero creativo y de proponer ideas variadas y prácticas.',
        limits:
          'El modelo no sabe nada posterior a su entrenamiento y no puede buscar nada en internet. Comprueba tú los datos, las fechas y los precios.',
        faq: [
          {
            q: '¿Puede buscar ideas en la web?',
            a: 'No. Witlet no navega por la web. Las ideas salen del modelo de tu Mac, así que comprueba tú los datos, las fechas y los precios.',
          },
          {
            q: '¿Puedo tener juntos los chats relacionados?',
            a: 'Sí. Ponlos en un proyecto, una carpeta con nombre en la barra lateral. Un proyecto puede tener su propio asistente para los chats nuevos.',
          },
          {
            q: '¿Puedo guardar un plan que haya escrito?',
            a: 'Sí. Exporta el chat como texto sin formato, Markdown o PDF, o copia la última respuesta con Mayúsculas-Comando-C.',
          },
        ],
      },
      code: {
        label: 'Ayuda con código',
        metaTitle: 'Asistente de programación con IA sin conexión en Mac — Witlet',
        description:
          'Explica, corrige y escribe código con un modelo de IA que funciona en tu Mac. Witlet funciona sin conexión, colorea el código y no envía tu código fuente.',
        title: 'Un asistente de programación sin conexión para tu Mac',
        intro:
          '«Ayuda con código» es uno de los seis asistentes integrados en Witlet. Pega código y pídele que lo explique, lo corrija o escriba algo. El modelo se ejecuta en tu Mac, así que tu código fuente no se envía a ningún sitio.',
        purpose: 'Explicar, corregir y escribir código',
        behaviour: 'Tiene instrucciones de ser cuidadoso, de explicar las correcciones con brevedad y de mostrar el código.',
        limits:
          'En un Mac con 8 GB va bien para fragmentos cortos. 16 GB o más es mejor para piezas de código más grandes. Witlet no ejecuta ni prueba el código.',
        faq: [
          {
            q: '¿Mi código se envía a un servidor?',
            a: 'No. El modelo se ejecuta en tu Mac y el chat se guarda ahí.',
          },
          {
            q: '¿Puede leer mis archivos de código fuente?',
            a: 'Sí. Adjunta hasta tres archivos por mensaje, de hasta 25 MB cada uno. El código fuente, los archivos JSON y los archivos de registro se leen como texto.',
          },
          {
            q: '¿Qué lenguajes de programación conoce?',
            a: 'Depende del modelo que hayas elegido. Witlet no indica los lenguajes de cada modelo. El código de las respuestas se colorea según el lenguaje.',
          },
        ],
      },
    },
  },

  documents: {
    rows: {
      files: 'Tipos de archivo',
      perMessage: 'En un mensaje',
      models: 'Funciona con',
      read: 'Dónde se lee',
      cites: 'Las respuestas indican',
      kept: 'Qué guarda el chat',
      cannot: 'No puede leer',
    },
    perMessageValue: 'Hasta {count} documentos, de {mb} MB cada uno',
    modelsValue: 'Todos los modelos, no solo los que pueden ver imágenes',
    readValue: 'En tu Mac. No se sube nada.',
    keptValue: 'El texto que ha leído, no el archivo',
    cites: { page: 'La página', section: 'La sección', row: 'La hoja y la fila' },
    steps: [
      'Abre un chat en Witlet.',
      'Haz clic en el clip del cuadro de mensaje (Mayúsculas-Comando-A), suelta el archivo encima o copia el archivo en el Finder y pégalo.',
      'Haz tu pregunta. Las preguntas posteriores siguen usando el documento.',
      'Desde el Finder, también puedes seleccionar archivos, hacer clic con la tecla Control presionada y elegir Servicios ▸ Preguntar a Witlet sobre los archivos.',
    ],
    commonFaq: [
      {
        q: '¿Se sube mi archivo?',
        a: 'No. Witlet convierte el archivo en texto en tu Mac, y el modelo que responde también se ejecuta ahí. El chat guarda el texto, no el archivo.',
      },
      {
        q: '¿Qué longitud puede tener el documento?',
        a: 'Un archivo puede ocupar hasta 25 MB, y un mensaje puede llevar hasta tres. Un documento largo se divide en partes, y al modelo solo llegan las que mejor encajan con cada pregunta. El medidor de contexto muestra cuándo ocurre.',
      },
    ],
    items: {
      pdf: {
        label: 'PDF',
        metaTitle: 'Chatear con un PDF sin conexión en Mac — Witlet',
        description:
          'Haz preguntas sobre un PDF con un modelo de IA que se ejecuta en tu Mac. Witlet lo lee en local, no sube nada y las respuestas indican la página.',
        title: 'Chatea con un PDF sin conexión en tu Mac',
        intro:
          'Witlet lee un PDF en tu Mac y te deja hacer preguntas sobre él. El archivo no se sube, y las respuestas indican la página de la que proceden.',
        cannot: 'PDF protegidos con contraseña. Quita la contraseña y vuelve a adjuntar el archivo.',
        faq: [
          {
            q: '¿Puede leer un PDF escaneado?',
            a: 'Sí. Las páginas escaneadas se leen con reconocimiento de texto en tu Mac. Si no se distingue ninguna palabra, Witlet te lo dice.',
          },
          {
            q: '¿Puede abrir un PDF con contraseña?',
            a: 'No. Quita primero la contraseña y vuelve a adjuntar el archivo.',
          },
        ],
      },
      'scanned-pdf': {
        label: 'PDF escaneado',
        metaTitle: 'Preguntar sobre un PDF escaneado sin conexión en Mac — Witlet',
        description:
          'Witlet lee las páginas de un PDF escaneado con reconocimiento de texto en tu Mac y responde preguntas sobre ellas con un modelo de IA local. Nada se sube.',
        title: 'Haz preguntas sobre un PDF escaneado, sin conexión',
        intro:
          'Un PDF escaneado contiene imágenes de páginas, no texto. Witlet reconoce las palabras en tu Mac y luego te deja hacer preguntas sobre ellas. No se envía nada a ningún servicio de reconocimiento.',
        cannot:
          'Escaneos en los que no se distingue ninguna palabra, como páginas en blanco o imágenes sin texto. Witlet te lo dice.',
        faq: [
          {
            q: '¿El escaneo se envía a un servicio de reconocimiento?',
            a: 'No. Las palabras se reconocen en tu Mac.',
          },
          {
            q: '¿Hace falta un modelo que pueda ver imágenes?',
            a: 'No. Las páginas escaneadas se convierten primero en texto, así que funciona con todos los modelos.',
          },
        ],
      },
      word: {
        label: 'Word',
        metaTitle: 'Chatear con un documento de Word sin conexión en Mac — Witlet',
        description:
          'Pregunta sobre un archivo de Word (.docx o .doc) con un modelo de IA que se ejecuta en tu Mac. Witlet lo lee en local y las respuestas indican la sección.',
        title: 'Chatea con un documento de Word sin conexión en tu Mac',
        intro:
          'Witlet lee archivos de Word en tu Mac, tanto .docx como el formato antiguo .doc, y te deja hacer preguntas sobre ellos. Para esto no hace falta tener Word instalado, y el archivo no se sube.',
        cannot: 'Nada indicado para los archivos de Word. Si un archivo no tiene texto que leer, Witlet te avisa.',
        faq: [
          {
            q: '¿Necesito tener Microsoft Word instalado?',
            a: 'No. Witlet lee el archivo por sí mismo.',
          },
          {
            q: '¿Cambia mi documento?',
            a: 'No. Witlet solo lee el archivo. Para usar una respuesta, cópiala y pégala en tu documento.',
          },
        ],
      },
      excel: {
        label: 'Excel',
        metaTitle: 'Preguntar sobre un archivo Excel sin conexión en Mac — Witlet',
        description:
          'Haz preguntas sobre un libro de Excel (.xlsx) con un modelo de IA que se ejecuta en tu Mac. Witlet lee cada hoja como una tabla y puede indicar la fila.',
        title: 'Haz preguntas sobre un archivo de Excel, sin conexión',
        intro:
          'Witlet lee un libro de Excel (.xlsx) en tu Mac, una tabla por hoja, y te deja hacer preguntas sobre él. Las respuestas pueden indicar la hoja y la fila de las que proceden.',
        cannot:
          'El formato antiguo .xls y los archivos de Numbers. Guarda el archivo .xls como .xlsx o CSV. En Numbers, elige Archivo ▸ Exportar a ▸ Excel o CSV.',
        faq: [
          {
            q: '¿Puede leer archivos .xls o de Numbers?',
            a: 'No. Guarda el archivo .xls como libro de Excel (.xlsx) o CSV. En Numbers, elige Archivo ▸ Exportar a ▸ Excel o CSV y adjunta ese archivo.',
          },
          {
            q: '¿Puede hacer las cuentas por mí?',
            a: 'Puede responder preguntas sobre la tabla, pero un modelo puede equivocarse con las operaciones. Comprueba los totales en tu hoja de cálculo.',
          },
        ],
      },
      csv: {
        label: 'CSV',
        metaTitle: 'Preguntar sobre un archivo CSV sin conexión en Mac — Witlet',
        description:
          'Haz preguntas sobre un archivo CSV o TSV con un modelo de IA que se ejecuta en tu Mac. Witlet lo lee en local como una tabla y puede indicar la fila.',
        title: 'Haz preguntas sobre un archivo CSV, sin conexión',
        intro:
          'Witlet lee archivos CSV y TSV en tu Mac como tablas y te deja hacer preguntas sobre ellos. Las respuestas pueden indicar la fila de la que proceden, y el archivo no se sube.',
        cannot: 'Nada indicado para los archivos CSV y TSV. Si un archivo no tiene texto que leer, Witlet te avisa.',
        faq: [
          {
            q: '¿También lee archivos separados por tabulaciones?',
            a: 'Sí. Tanto los archivos separados por comas (.csv) como los separados por tabulaciones (.tsv) se leen como tablas.',
          },
          {
            q: '¿Puede hacer las cuentas por mí?',
            a: 'Puede responder preguntas sobre la tabla, pero un modelo puede equivocarse con las operaciones. Comprueba los totales en una hoja de cálculo.',
          },
        ],
      },
      markdown: {
        label: 'Markdown',
        metaTitle: 'Chatear con notas en Markdown sin conexión en Mac — Witlet',
        description:
          'Haz preguntas sobre archivos Markdown con un modelo de IA que se ejecuta en tu Mac. Witlet lee los .md en local y también exporta los chats como Markdown.',
        title: 'Chatea con tus notas en Markdown sin conexión en tu Mac',
        intro:
          'Witlet lee archivos Markdown (.md y .markdown) en tu Mac y te deja hacer preguntas sobre ellos. Las respuestas se escriben con formato, y un chat se puede exportar como Markdown.',
        cannot: 'Nada indicado para los archivos Markdown. Si un archivo no tiene texto que leer, Witlet te avisa.',
        faq: [
          {
            q: '¿Puedo obtener la respuesta en Markdown?',
            a: 'Sí. Exporta el chat como Markdown con Mayúsculas-Comando-E. El archivo lleva un encabezado YAML (front matter) con el título, el modelo y las fechas.',
          },
          {
            q: '¿Cuántos archivos Markdown puedo adjuntar?',
            a: 'Hasta tres por mensaje, de hasta 25 MB cada uno.',
          },
        ],
      },
      text: {
        label: 'Texto sin formato',
        metaTitle: 'Chatear con un archivo de texto o registro en Mac — Witlet',
        description:
          'Haz preguntas sobre archivos de texto sin formato y de registro con un modelo de IA que se ejecuta en tu Mac. Witlet los lee en local y no se sube nada.',
        title: 'Chatea con un archivo de texto o de registro, sin conexión',
        intro:
          'Witlet lee archivos de texto sin formato y de registro en tu Mac y te deja hacer preguntas sobre ellos. No se sube nada, así que un registro con datos privados se queda en tu Mac.',
        cannot: 'Nada indicado para los archivos de texto. Si un archivo no tiene texto que leer, Witlet te avisa.',
        faq: [
          {
            q: '¿Puede leer un registro muy largo?',
            a: 'Un archivo puede ocupar hasta 25 MB. Un archivo largo se divide en partes, y al modelo solo llegan las que mejor encajan con tu pregunta, así que menciona el error o la hora por los que preguntas.',
          },
          {
            q: '¿Puedo pegar texto sin un archivo?',
            a: 'Sí. Pégalo en el cuadro de mensaje, o selecciónalo en otra app y elige Servicios ▸ Preguntar a Witlet.',
          },
        ],
      },
      code: {
        label: 'Código y JSON',
        metaTitle: 'Preguntar sobre archivos de código y JSON en Mac — Witlet',
        description:
          'Haz preguntas sobre archivos de código fuente y JSON con un modelo de IA que se ejecuta en tu Mac. Witlet los lee en local y tu código no se envía.',
        title: 'Haz preguntas sobre archivos de código y JSON, sin conexión',
        intro:
          'Witlet lee archivos de código fuente y JSON en tu Mac como texto y te deja hacer preguntas sobre ellos. El modelo se ejecuta en local, así que tu código no se envía a ningún servidor.',
        cannot: 'Witlet lee el código. No lo ejecuta ni lo prueba.',
        faq: [
          {
            q: '¿Cuántos archivos puedo adjuntar?',
            a: 'Hasta tres por mensaje, de hasta 25 MB cada uno.',
          },
          {
            q: '¿El código de las respuestas aparece resaltado?',
            a: 'Sí. El código de las respuestas se colorea según el lenguaje y tiene un botón para copiarlo.',
          },
        ],
      },
      html: {
        label: 'HTML',
        metaTitle: 'Chatear con un archivo HTML sin conexión en Mac — Witlet',
        description:
          'Haz preguntas sobre una página web guardada con un modelo de IA que se ejecuta en tu Mac. Witlet lee en local el texto del archivo HTML y no sube nada.',
        title: 'Chatea con un archivo HTML sin conexión en tu Mac',
        intro:
          'Witlet lee en tu Mac el texto de un archivo HTML guardado y te deja hacer preguntas sobre él. Los scripts y los estilos se omiten, y los títulos marcan las secciones que indican las respuestas.',
        cannot: 'Direcciones web. Witlet no abre páginas web por sí mismo, así que guarda primero la página como archivo.',
        faq: [
          {
            q: '¿Puedo darle una dirección web?',
            a: 'No. Witlet no abre páginas web. Guarda la página como archivo HTML, o selecciona el texto en tu navegador y elige Servicios ▸ Preguntar a Witlet.',
          },
          {
            q: '¿Lee las imágenes de la página?',
            a: 'No. Lee el texto del archivo HTML.',
          },
        ],
      },
      rtf: {
        label: 'RTF',
        metaTitle: 'Chatear con un documento RTF sin conexión en Mac — Witlet',
        description:
          'Haz preguntas sobre documentos RTF y RTFD con un modelo de IA que se ejecuta en tu Mac. Witlet los lee en local y no se sube nada.',
        title: 'Chatea con un documento RTF sin conexión en tu Mac',
        intro:
          'Witlet lee documentos de texto enriquecido (.rtf y .rtfd) en tu Mac y te deja hacer preguntas sobre ellos. El archivo no se sube.',
        cannot: 'Nada indicado para los archivos RTF. Si un archivo no tiene texto que leer, Witlet te avisa.',
        faq: [
          {
            q: '¿También lee archivos .rtfd?',
            a: 'Sí. Witlet lee documentos .rtf y .rtfd.',
          },
          {
            q: '¿Cambia mi documento?',
            a: 'No. Witlet solo lee el archivo.',
          },
        ],
      },
    },
  },

  features: {
    items: {
      'quick-ask': {
        label: 'Quick Ask',
        metaTitle: 'Preguntar a la IA desde cualquier app del Mac — Witlet',
        description:
          'Selecciona texto en cualquier app del Mac y pregunta a Witlet sobre él desde el menú Servicios o con un atajo. Un pequeño panel responde en tu Mac.',
        title: 'Pregunta desde cualquier app del Mac con Quick Ask',
        intro:
          'Quick Ask es un pequeño panel que se abre sobre la app en la que estás. Selecciona texto, haz una pregunta o elige una acción rápida, y el modelo de tu Mac responde. Nada de lo que hay en el panel se guarda a menos que tú lo pidas.',
        rows: [
          ['Se abre con', 'Control-Opción-Comando-Espacio, desde cualquier lugar, incluso sobre apps a pantalla completa'],
          ['Desde un texto seleccionado', 'Servicios ▸ Preguntar a Witlet, o Servicios ▸ Resumir con Witlet'],
          ['Desde archivos en el Finder', 'Servicios ▸ Preguntar a Witlet sobre los archivos'],
          [
            'Acciones rápidas',
            '«Resumir», «Explicar», «Puntos clave» y «Redactar una respuesta» (de Comando-1 a Comando-4)',
          ],
          [
            'Se guarda',
            'Nada, a menos que elijas «Continuar en Witlet». El panel se vacía tras 10 minutos oculto.',
          ],
          ['Permisos', 'No hacen falta permisos adicionales'],
        ],
        steps: [
          'Selecciona texto en Mail, Safari o cualquier otra app.',
          'Haz clic en la selección con la tecla Control presionada y elige Servicios ▸ Preguntar a Witlet, o presiona Control-Opción-Comando-Espacio.',
          'Escribe una pregunta o elige una acción rápida, como «Resumir» o «Redactar una respuesta».',
          'Copia la respuesta con Mayúsculas-Comando-C, o elige «Continuar en Witlet» para conservarla como chat guardado.',
        ],
        faq: [
          {
            q: '¿Puedo cambiar el atajo de teclado?',
            a: 'Sí. Abre Witlet ▸ Configuración ▸ Quick Ask para cambiarlo o desactivarlo. Si las teclas ya están en uso, Witlet te lo dice y conserva las anteriores.',
          },
          {
            q: '¿Witlet tiene que estar abierto?',
            a: 'Mientras el atajo está activado, Witlet sigue funcionando después de cerrar su última ventana. También puedes hacer que se abra al iniciar sesión, en Configuración ▸ Quick Ask.',
          },
          {
            q: '¿El texto seleccionado se envía a algún sitio?',
            a: 'No. macOS le pasa la selección a Witlet en tu Mac, y el modelo que responde se ejecuta ahí.',
          },
        ],
      },
      dictation: {
        label: 'Dictado',
        metaTitle: 'Dictar a un chat de IA sin conexión en Mac — Witlet',
        description:
          'Dicta tu mensaje en Witlet para Mac. La voz se reconoce solo en tu Mac, sin recurrir a un servidor, y no se envía nada hasta que envías el mensaje.',
        title: 'Dicta tu mensaje en tu Mac',
        intro:
          'En Witlet puedes decir un mensaje en voz alta y ver cómo las palabras aparecen en el cuadro de mensaje mientras hablas. Eliges el idioma que hablas y lo descargas una sola vez. Después, la voz se reconoce en tu Mac y el audio no se envía a ningún sitio.',
        rows: [
          ['Empieza con', 'El micrófono del cuadro de mensaje, o Mayúsculas-Comando-D'],
          ['Se reconoce', 'Solo en tu Mac'],
          ['Idiomas', '95 idiomas y variantes, cada uno se descarga una sola vez (unos 35 MB)'],
          ['Adónde van las palabras', 'Al cuadro de mensaje, donde está el cursor, mientras hablas'],
          ['Se guarda', 'El texto que envías. No se guarda ninguna grabación.'],
          ['Cancelar', 'Escape quita las palabras dictadas'],
          ['Opciones', 'Haz doble clic en el micrófono para elegir otro micrófono, el idioma o «Mantener presionado para grabar»'],
          ['Permisos', 'La primera vez, macOS pide permiso para el micrófono'],
        ],
        steps: [
          'Haz clic en el micrófono del cuadro de mensaje, o presiona Mayúsculas-Comando-D.',
          'La primera vez, elige el idioma que hablas y descárgalo. Luego permite el micrófono cuando macOS lo pida.',
          'Habla. Las palabras aparecen en el cuadro de mensaje mientras hablas, y puedes escribir al mismo tiempo.',
          'Haz clic otra vez en el micrófono o presiona Retorno para parar. Edita las palabras si quieres y envía.',
        ],
        faq: [
          {
            q: '¿Mi voz se envía a un servidor?',
            a: 'No. La voz se reconoce en tu Mac, sin recurrir a un servidor. Solo la descarga del idioma usa internet, una vez.',
          },
          {
            q: '¿En qué idiomas puedo dictar?',
            a: 'En 95 idiomas y variantes. Cambia el tuyo en Configuración ▸ Voz, donde también puedes eliminar descargas. La voz no está disponible en tagalo ni en criollo haitiano.',
          },
          {
            q: '¿Se guarda alguna grabación?',
            a: 'No. Las palabras van al cuadro de mensaje y el audio no se guarda.',
          },
          {
            q: 'El dictado no empieza. ¿Qué reviso?',
            a: 'Revisa que hayas elegido un idioma hablado en Configuración ▸ Voz y que Witlet tenga permiso para usar el micrófono en Configuración del Sistema. Si el micrófono está desactivado, el cuadro de mensaje lo indica y puede abrir Configuración del Sistema.',
          },
        ],
      },
      'voice-mode': {
        label: 'Modo de voz',
        metaTitle: 'Habla con una IA sin conexión en Mac, iPhone y iPad — Witlet',
        description:
          'Conversa con un modelo de IA en Witlet sin usar las manos. Escucha, responde en voz alta y se detiene si lo interrumpes. Tu voz no sale del dispositivo.',
        title: 'Habla con tu modelo sin usar las manos',
        intro:
          'En el Modo de voz hablas con el modelo en lugar de escribir. Witlet escucha, envía lo que dijiste cuando haces una pausa y lee la respuesta en voz alta mientras se escribe. Todo ocurre solo en tu dispositivo.',
        rows: [
          ['Empieza con', 'El botón de onda del cuadro de mensaje, o Control-Comando-V en un Mac'],
          ['Funciona en', 'Mac, iPhone y iPad'],
          ['Idiomas', '95 idiomas y variantes, cada uno se descarga una sola vez (unos 35 MB)'],
          ['Interrumpir', 'Habla encima de la respuesta y se detiene'],
          ['Se guarda', 'Las palabras, en el chat. No se guarda ninguna grabación.'],
          ['Ajustes', 'Configuración ▸ Voz: el idioma, la voz y la velocidad de habla'],
        ],
        steps: [
          'Abre un chat y presiona el botón de onda, o elige Chat ▸ Iniciar chat de voz en un Mac.',
          'La primera vez, elige el idioma que hablas, descárgalo y permite el micrófono.',
          'Habla. Cuando haces una pausa, Witlet envía lo que dijiste y lee la respuesta en voz alta.',
          'Habla encima para interrumpir. Al terminar, toda la conversación queda en el chat.',
        ],
        faq: [
          {
            q: '¿Mi voz se envía a un servidor?',
            a: 'No. La voz se convierte en texto en tu dispositivo, y una de las voces de Apple lee la respuesta en tu dispositivo. No se guarda ninguna grabación.',
          },
          {
            q: '¿El Modo de voz funciona sin conexión?',
            a: 'Sí, una vez descargados un modelo y tu idioma.',
          },
          {
            q: '¿Qué pasa si dejo de hablar?',
            a: 'Tras unos 30 segundos de silencio, Witlet hace una pausa y apaga el micrófono. Vuelve a empezar cuando quieras.',
          },
        ],
      },
      'iphone-ipad': {
        label: 'iPhone y iPad',
        metaTitle: 'Chat de IA privado y sin conexión en iPhone y iPad — Witlet',
        description:
          'Usa un modelo de IA en tu iPhone o iPad con Witlet. Chatea sin conexión, habla sin usar las manos y pregunta por fotos, escaneos y archivos. Sin cuenta.',
        title: 'Witlet en iPhone y iPad',
        intro:
          'Witlet ejecuta modelos de IA en iPhone y iPad igual que en un Mac. La configuración revisa el dispositivo, recomienda modelos que caben en su memoria y descarga el que elijas. Después, el chat funciona sin conexión.',
        rows: [
          ['Necesita', 'iOS o iPadOS 17 o posterior. Si el dispositivo no puede ejecutar un modelo, la configuración lo dice.'],
          ['Chats', 'En el iPhone, desliza el dedo por el chat para abrir la lista. En el iPad puede quedarse junto al chat.'],
          ['Adjuntar', 'Fotos, imágenes tomadas con la cámara, documentos escaneados y archivos'],
          ['Hablar', 'Toca el micrófono para dictar, o mantenlo presionado y suéltalo al terminar'],
          ['No puede leer', 'Archivos de Word. Expórtalos antes como PDF.'],
          ['Solo en el Mac', 'Biblioteca, Reuniones, Quick Ask, Atajos y el servidor local'],
        ],
        steps: [
          'Descarga Witlet de la App Store en tu iPhone o iPad y ábrelo.',
          'Deja que la configuración revise el dispositivo y elige el tipo de ayuda que quieres.',
          'Elige un modelo recomendado y descárgalo. La descarga continúa aunque salgas de la app.',
          'Chatea, dicta o inicia un chat de voz. También funciona en modo avión.',
        ],
        faq: [
          {
            q: '¿Mis chats se sincronizan con mi Mac?',
            a: 'No. Los chats se quedan en el dispositivo donde los escribiste. Puedes exportar o compartir un chat cuando quieras.',
          },
          {
            q: '¿Qué modelos puede usar mi iPhone?',
            a: 'Depende de la memoria que iOS le permite usar a Witlet. Los dispositivos con 4 GB solo reciben los modelos más pequeños. Cada modelo muestra si encaja bien antes de descargarlo.',
          },
          {
            q: '¿Qué pasa si salgo de la app durante una respuesta?',
            a: 'iOS detiene el modelo en segundo plano. Lo ya escrito se conserva y puedes continuar la respuesta al volver.',
          },
        ],
      },
      pictures: {
        label: 'Imágenes',
        metaTitle: 'Preguntar a una IA sin conexión sobre imágenes en Mac — Witlet',
        description:
          'Con un modelo que puede ver imágenes, adjunta hasta cuatro por mensaje en Witlet para Mac. Se reducen y se guardan en tu Mac, y nunca se suben.',
        title: 'Pregunta sobre imágenes con un modelo que puede verlas',
        intro:
          'Algunos modelos de Witlet pueden ver imágenes, además de leer texto. Adjunta una foto, una captura de pantalla o un diagrama y pregunta sobre ello. La imagen se queda en tu Mac.',
        rows: [
          ['Necesita', 'Un modelo marcado como «Texto e imágenes» en la lista de modelos'],
          ['En un mensaje', 'Hasta 4 imágenes'],
          ['Cómo añadirlas', 'Con el clip (Mayúsculas-Comando-A), pegándolas o soltándolas en el cuadro de mensaje'],
          ['Preparación', 'Se reducen en tu Mac y se guardan con el chat como JPEG pequeños'],
          ['Se suben', 'Nunca'],
        ],
        steps: [
          'Abre Ventana ▸ Modelos (Mayúsculas-Comando-M) y descarga un modelo marcado como «Texto e imágenes».',
          'En un chat que use ese modelo, haz clic en el clip, o pega o suelta una imagen en el cuadro de mensaje.',
          'Haz tu pregunta sobre la imagen.',
        ],
        faq: [
          {
            q: '¿Qué modelos pueden ver imágenes?',
            a: 'Los marcados como «Texto e imágenes» en la lista de modelos. Las guías de modelos de este sitio indican si cada modelo puede.',
          },
          {
            q: '¿Qué pasa con un modelo de solo texto?',
            a: 'Un modelo de solo texto no puede ver imágenes. En su lugar, Witlet convierte en texto las palabras de la imagen en tu Mac, igual que con los documentos, así que puedes preguntar por ellas.',
          },
          {
            q: '¿Se suben mis imágenes?',
            a: 'No. Se reducen en tu Mac y se guardan con ese chat.',
          },
        ],
      },
      tables: {
        label: 'Tablas a partir de imágenes',
        metaTitle: 'Pasar una tabla de una imagen a Excel en Mac — Witlet',
        description:
          'Witlet para Mac encuentra la tabla de una foto o captura y la muestra como cuadrícula para revisarla, corregirla, copiarla o guardarla como CSV o Excel.',
        title: 'Convierte la imagen de una tabla en una hoja de cálculo',
        intro:
          'Dale a Witlet una foto o una captura de una tabla impresa y la verás como cuadrícula junto a la imagen. Revísala, corrige lo que haga falta y luego cópiala o guárdala como archivo. La imagen se queda en tu Mac.',
        rows: [
          ['Empieza con', '«Extraer tabla» en una imagen de un chat, o Archivo ▸ Extraer tabla de una imagen'],
          ['Lee', 'Texto impreso, no escritura a mano ni gráficos'],
          ['Celdas dudosas', 'Aparecen coloreadas, para que las revises primero'],
          ['Puedes cambiar', 'Cualquier celda, las filas y columnas, y si la primera fila es un encabezado'],
          ['Copiar', 'Como tabla para Numbers, Excel o Pages, o como Markdown'],
          ['Guardar como', 'CSV o Excel'],
          ['Se sube', 'Nunca. La tabla se encuentra en tu Mac.'],
        ],
        steps: [
          'Haz clic con la tecla Control presionada en una imagen del cuadro de mensaje o de un chat y elige «Extraer tabla». Si la imagen está en un archivo, elige Archivo ▸ Extraer tabla de una imagen.',
          'Compara la cuadrícula con la imagen, empezando por las celdas coloreadas. Haz doble clic en una celda para corregirla.',
          'Agrega o quita filas y columnas si hace falta, e indica si la primera fila es un encabezado.',
          'Copia la tabla con Comando-C, guárdala como CSV o Excel, o elige «Preguntar sobre esta tabla» para preguntar por ella en un chat.',
        ],
        faq: [
          {
            q: '¿Qué tan precisa es?',
            a: 'Puede equivocarse. A veces lee mal un carácter, como O en lugar de 0, une dos columnas o divide una. Compara la cuadrícula con la imagen antes de confiar en ella.',
          },
          {
            q: '¿Necesito un modelo que pueda ver imágenes?',
            a: 'No. La tabla se encuentra con reconocimiento de texto en tu Mac, no con el modelo.',
          },
          {
            q: '¿Cuánto tarda?',
            a: 'Normalmente unos segundos. Mientras Witlet escribe una respuesta puede tardar mucho más, y la ventana lo indica.',
          },
          {
            q: '¿Y si Witlet no encuentra ninguna tabla?',
            a: 'Te lo dice y te ofrece en su lugar el texto de la imagen.',
          },
        ],
      },
      library: {
        label: 'Biblioteca',
        metaTitle: 'Buscar en tus archivos y preguntarles sin conexión — Witlet',
        description:
          'Agrega carpetas a la Biblioteca de Witlet para Mac, busca en el texto de sus archivos y pregunta sobre ellos. Las respuestas citan el archivo y el lugar.',
        title: 'Busca en tus carpetas y hazles preguntas',
        intro:
          'Agrega carpetas a la Biblioteca y Witlet lee el texto de sus archivos en tu Mac. Después puedes buscar en todos mientras escribes, o hacer una pregunta en un chat y recibir una respuesta que muestra de qué archivos salió.',
        rows: [
          ['Se configura en', 'Configuración ▸ Biblioteca ▸ Agregar carpeta'],
          ['Lee', 'Archivos PDF, Word, RTF, texto, Markdown, código, HTML, Excel y CSV, y el texto de las imágenes'],
          ['Buscar', 'Archivo ▸ Buscar en la Biblioteca (Mayúsculas-Comando-F)'],
          ['Preguntar', 'El botón de los libros en el cuadro de mensaje: «Mi Biblioteca» o una carpeta'],
          ['Las respuestas muestran', 'Fuentes numeradas, cada una con el archivo y el lugar exacto'],
          [
            'Quedan fuera',
            'Entre otros, los archivos de más de 25 MB, los protegidos con contraseña y los de iCloud que no están en tu Mac. «Mostrar archivos omitidos» explica el motivo de cada uno.',
          ],
          ['Tus archivos', 'Nunca se modifican ni se suben'],
        ],
        steps: [
          'Abre Witlet ▸ Configuración ▸ Biblioteca, haz clic en «Agregar carpeta» y elige una carpeta. Witlet lee sus archivos en segundo plano.',
          'Para encontrar algo, elige Archivo ▸ Buscar en la Biblioteca (Mayúsculas-Comando-F) y escribe. Selecciona un resultado para ver el texto que lo rodea.',
          'Para hacer una pregunta, haz clic en el botón de los libros del cuadro de mensaje, elige «Mi Biblioteca» o una carpeta, y envía tu pregunta.',
          'Haz clic en una fuente debajo de la respuesta para leer el pasaje del que salió. Desde ahí puedes abrir el archivo.',
        ],
        faq: [
          {
            q: '¿Qué pasa cuando cambian mis archivos?',
            a: 'Mientras Witlet está abierto, un archivo que agregas, editas, renombras o eliminas se actualiza en la Biblioteca un par de segundos después. Los cambios hechos con Witlet cerrado se ponen al día la próxima vez que se abre.',
          },
          {
            q: '¿Y si la respuesta no está en mis archivos?',
            a: 'Cuando nada en la Biblioteca coincide, Witlet te lo dice en lugar de dejar que el modelo responda de memoria. Entonces puedes elegir «Preguntar sin la Biblioteca».',
          },
          {
            q: '¿Puede encontrar la misma idea con otras palabras?',
            a: 'Sí, con una descarga más de 252 MB, que se ofrece en Configuración ▸ Biblioteca ▸ Búsqueda por significado. Así Witlet también encuentra pasajes que dicen lo mismo con otras palabras o en otro idioma. Tus archivos se siguen leyendo solo en tu Mac.',
          },
          {
            q: '¿La Biblioteca puede leer Notas o Mail?',
            a: 'No directamente. Exporta una nota como PDF, o guarda un correo como texto enriquecido o texto sin formato, en una carpeta que esté en tu Biblioteca.',
          },
        ],
      },
      meetings: {
        label: 'Reuniones',
        metaTitle: 'Grabar y transcribir reuniones sin conexión en Mac — Witlet',
        description:
          'Graba una reunión en Witlet para Mac y ve las palabras a medida que se reconocen. La transcripción y las notas se hacen en tu Mac, y ahí se quedan.',
        title: 'Graba una reunión y obtén las notas en tu Mac',
        intro:
          'Witlet graba una reunión o una nota de voz con el micrófono y muestra las palabras a medida que se reconocen. Cuando paras, el modelo de tu Mac escribe las notas. La grabación, la transcripción y las notas se quedan en tu Mac.',
        rows: [
          ['Empieza con', 'Archivo ▸ Nueva grabación, o Control-Comando-R'],
          ['Graba', 'El micrófono. No se graba el sonido de otras apps.'],
          ['Transcripción', 'Se reconoce solo en tu Mac'],
          [
            'Notas',
            'Resumen, puntos clave, decisiones, pendientes para marcar y preguntas abiertas, cada uno con el momento en que se dijo',
          ],
          ['Exportar', 'Markdown, PDF o texto sin formato, o «Copiar notas»'],
          ['Espacio necesario', 'Unos 30 MB por hora'],
          ['Eliminar', 'Solo la grabación, o la reunión entera'],
          ['Idioma', 'Se elige antes de empezar, con el botón junto a «Nueva grabación». Cada uno se descarga una sola vez.'],
          ['Permisos', 'La primera vez, macOS pide permiso para el micrófono'],
        ],
        steps: [
          'Elige el idioma de la reunión con el botón junto a «Nueva grabación». Luego elige Archivo ▸ Nueva grabación, o presiona Control-Comando-R, y permite el micrófono cuando macOS lo pida la primera vez.',
          'Hablen. Las palabras aparecen a medida que se reconocen, y puedes pausar cuando quieras.',
          'Presiona otra vez Control-Comando-R para parar. El modelo que usa tu chat escribe entonces las notas.',
          'Haz clic en una hora de las notas o de la transcripción para reproducir la grabación desde ahí. Las notas pueden tener errores: revísalas y edita lo que haga falta.',
          'Exporta la reunión, o elige «Preguntar sobre esta reunión» para preguntar por ella en un chat.',
        ],
        faq: [
          {
            q: '¿Puede grabar los dos lados de una llamada?',
            a: 'Solo graba lo que oye el micrófono. Reproduce la llamada por los altavoces de tu Mac y oirá a ambas partes. Con audífonos, solo se te oye a ti.',
          },
          {
            q: '¿Necesito permiso para grabar a otras personas?',
            a: 'Según dónde estés, puede hacer falta su consentimiento. Witlet te lo recuerda la primera vez que grabas.',
          },
          {
            q: '¿La grabación se envía a algún sitio?',
            a: 'No. La voz se reconoce y las notas se escriben en tu Mac. Solo se descarga, una vez, el idioma que eliges.',
          },
          {
            q: '¿Qué pasa si Witlet se cierra mientras graba?',
            a: 'Solo se pierden los últimos instantes. La próxima vez que abras Reuniones, la grabación aparece como recuperada, y «Transcribir grabación» vuelve a hacer su transcripción.',
          },
        ],
      },
      shortcuts: {
        label: 'Atajos, Spotlight y Siri',
        metaTitle: 'IA sin conexión en Atajos, Spotlight y Siri en Mac — Witlet',
        description:
          'Usa Witlet en la app Atajos de tu Mac: haz una pregunta, resume un texto o pregunta sobre archivos, y aprovecha la respuesta. También en Spotlight y Siri.',
        title: 'Usa Witlet en Atajos, Spotlight y Siri',
        intro:
          'Witlet agrega sus propias acciones a la app Atajos, así que un atajo puede preguntar al modelo de tu Mac y usar la respuesta en el paso siguiente. Varias funcionan también desde Spotlight y Siri, sin crear ningún atajo.',
        rows: [
          ['Preguntar a Witlet', 'Hace una pregunta, con un asistente y un texto si quieres'],
          ['Ejecutar acción rápida', '«Resumir», «Explicar», «Puntos clave» o «Redactar una respuesta», sobre un texto'],
          ['Preguntar a Witlet sobre los archivos', 'Hasta 3 documentos y una pregunta, o un resumen si dejas la pregunta vacía'],
          ['También en Atajos', '«Abrir Quick Ask», «Nuevo chat» y «Empezar a grabar»'],
          ['En Spotlight y Siri', '«Preguntar a Witlet», «Ejecutar acción rápida», «Abrir Quick Ask» y «Empezar a grabar»'],
          ['Longitud de una respuesta', 'Hasta unos 2000 caracteres'],
          ['Las respuestas se escriben', 'Solo en tu Mac'],
        ],
        steps: [
          'Abre la app Atajos y crea un atajo nuevo.',
          'Busca Witlet entre las acciones y agrega una, como «Preguntar a Witlet».',
          'Escribe la pregunta, o usa el texto de una acción anterior. Elige un asistente si quieres.',
          'Agrega una acción que use la respuesta, por ejemplo para copiarla al portapapeles, y ejecuta el atajo.',
          'Para preguntar sin un atajo, escribe «Preguntar a Witlet» en Spotlight o díselo a Siri.',
        ],
        faq: [
          {
            q: '¿Witlet tiene que estar abierto?',
            a: 'No. «Preguntar a Witlet», «Ejecutar acción rápida» y «Preguntar a Witlet sobre los archivos» funcionan sin abrir la ventana de Witlet, incluso si Witlet no está en ejecución. La configuración inicial tiene que estar terminada, con un modelo descargado.',
          },
          {
            q: '¿Y si Witlet ya está escribiendo una respuesta?',
            a: 'El atajo espera hasta un minuto. Nunca detiene una respuesta de un chat ni de Quick Ask.',
          },
          {
            q: '¿Qué pasa si algo sale mal?',
            a: 'El atajo explica qué pasó con palabras sencillas, por ejemplo si falta el modelo, si queda poca memoria o si no se puede leer un archivo.',
          },
        ],
      },
      export: {
        label: 'Compartir y exportar',
        metaTitle: 'Exportar un chat de IA como Markdown, PDF o texto — Witlet',
        description:
          'Guarda o comparte un chat de Witlet como texto sin formato, Markdown o un PDF paginado, o exporta todos los chats a un archivo. Todo se genera en tu Mac.',
        title: 'Exporta un chat como Markdown, PDF o texto sin formato',
        intro:
          'Witlet comparte o exporta un chat solo cuando tú lo pides. Elige texto sin formato, Markdown o PDF para un chat, o guarda todos los chats en un solo archivo.',
        rows: [
          ['Formatos', 'Texto sin formato, Markdown y PDF'],
          ['Atajo', 'Mayúsculas-Comando-E exporta el chat como Markdown'],
          ['Una exportación incluye', 'El título, el modelo, las fechas y el número de mensajes'],
          ['Markdown', 'Encabezado YAML (front matter) y, si lo eliges, las imágenes dentro del archivo'],
          [
            'PDF',
            'Paginado (Carta o A4 según la región), con respuestas con formato, código coloreado, imágenes y números de página',
          ],
          ['Todo a la vez', 'Archivo ▸ Exportar todos los chats guarda todos los chats en un solo archivo .witletexport'],
        ],
        steps: [
          'Abre el chat que quieres conservar.',
          'Haz clic en el botón «Compartir» de la barra de herramientas, o elige Chat ▸ Exportar chat.',
          'Elige texto sin formato, Markdown o PDF, y luego dónde guardarlo o con quién compartirlo.',
          'Para tener una copia de todo, elige Archivo ▸ Exportar todos los chats.',
        ],
        faq: [
          {
            q: '¿Adónde va un chat exportado?',
            a: 'Exportar guarda un archivo donde tú elijas. Compartir entrega el chat a la app o a la persona que elijas en el menú Compartir de macOS. Witlet no recibe nada en ninguno de los dos casos.',
          },
          {
            q: '¿Puedo exportar mientras se escribe una respuesta?',
            a: 'Espera a que termine la respuesta. Entonces se puede exportar el chat.',
          },
          {
            q: '¿Puedo hacer una copia de seguridad de todos mis chats?',
            a: 'Sí. Archivo ▸ Exportar todos los chats guarda todos los chats, con sus imágenes y el texto de sus documentos, en un solo archivo.',
          },
        ],
      },
      assistants: {
        label: 'Tus propios asistentes',
        metaTitle: 'Crear tu propio asistente de IA sin conexión en Mac — Witlet',
        description:
          'Crea cuantos asistentes quieras en Witlet para Mac, cada uno con nombre, ícono y tus instrucciones. Se ejecutan en tu Mac con cualquier modelo descargado.',
        title: 'Crea tu propio asistente en Witlet',
        intro:
          'Además de sus seis asistentes integrados, Witlet te deja crear los tuyos. Ponle a uno un nombre, un ícono e instrucciones, y elígelo para un chat. Witlet siempre agrega sus pautas de seguridad a tus instrucciones.',
        rows: [
          ['Cuántos', 'Tantos como quieras'],
          ['Cada uno tiene', 'Un nombre, un ícono y tus propias instrucciones'],
          ['Dónde', 'Configuración ▸ Asistentes, o «Nuevo asistente» en el chat'],
          ['Elegir uno', 'El botón del asistente en la barra de herramientas de un chat nuevo, u Opción-Comando-A'],
          ['Punto de partida', 'Cualquier asistente se puede duplicar, también los integrados'],
          ['Siempre se añaden', 'Las pautas de seguridad de Witlet'],
          ['Compartir uno', 'Como un pequeño archivo .witletassistant, con el botón ⋯ de Configuración ▸ Asistentes'],
        ],
        steps: [
          'Abre Witlet ▸ Configuración ▸ Asistentes y elige «Nuevo asistente».',
          'Ponle un nombre y un ícono, y escribe lo que quieres que haga.',
          'Empieza un chat nuevo, haz clic en el botón del asistente de la barra de herramientas y elígelo.',
          'El primer mensaje fija el asistente de ese chat. También pasa a ser el predeterminado para los chats nuevos y para Quick Ask.',
        ],
        faq: [
          {
            q: '¿Qué pasa con los chats si edito o elimino un asistente?',
            a: 'Editar un asistente cambia sus próximas respuestas en todos los chats que lo usan. Si eliminas uno, sus chats se conservan y pasan a responder con el asistente predeterminado.',
          },
          {
            q: '¿Puedo partir de un asistente integrado?',
            a: 'Sí. Duplica cualquiera de los seis asistentes integrados y modifica la copia.',
          },
          {
            q: '¿Mis instrucciones salen de mi Mac?',
            a: 'No. Los asistentes se guardan con tus chats en tu Mac. Uno solo sale de ahí si lo compartes o lo exportas.',
          },
          {
            q: '¿Puedo compartir un asistente con alguien?',
            a: 'Sí. En Configuración ▸ Asistentes, haz clic en el botón ⋯ que está a su lado y elige «Compartir» o «Exportar». El archivo contiene solo su nombre, su ícono y sus instrucciones. Quien lo abre en Witlet ve primero todo eso, y el asistente solo se agrega al hacer clic en «Añadir asistente».',
          },
        ],
      },
      projects: {
        label: 'Proyectos',
        metaTitle: 'Organizar chats de IA en proyectos en Mac — Witlet',
        description:
          'Agrupa los chats relacionados de Witlet en proyectos: carpetas con nombre en la barra lateral, con ícono y, si quieres, su asistente para chats nuevos.',
        title: 'Organiza tus chats en proyectos',
        intro:
          'Un proyecto es una carpeta con nombre en la barra lateral de Witlet para los chats que van juntos. Aparece entre tus chats fijados y los ordenados por fecha, y puede tener su propio asistente para los chats nuevos.',
        rows: [
          ['Un proyecto tiene', 'Un nombre, un ícono y, si quieres, el asistente con el que empiezan sus chats nuevos'],
          ['Crear uno', '«Nuevo proyecto» (Control-Comando-N), o el botón de carpeta de la barra lateral'],
          [
            'Mover un chat',
            '«Mover a proyecto» en el menú del chat (Opción-Comando-P), o arrastrarlo a un proyecto',
          ],
          ['Deshacer', 'Todos los movimientos se pueden deshacer'],
          ['Eliminar', 'Conserva los chats del proyecto o elimínalos con él'],
        ],
        steps: [
          'Presiona Control-Comando-N, o haz clic en el botón de carpeta de la barra lateral.',
          'Ponle al proyecto un nombre y un ícono. Si quieres, elige un asistente para sus chats nuevos.',
          'Arrastra chats al proyecto, o usa «Mover a proyecto» en el menú de un chat.',
          'Empieza un chat dentro del proyecto con el botón del signo más de su encabezado.',
        ],
        faq: [
          {
            q: '¿Qué pasa con los chats cuando elimino un proyecto?',
            a: 'Tú eliges. Elimina el proyecto y conserva sus chats, algo que se puede deshacer, o elimina los chats con él.',
          },
          {
            q: '¿La búsqueda sigue encontrando los chats de un proyecto?',
            a: 'Sí. La búsqueda abre los proyectos que tienen coincidencias, y el nombre de un proyecto encuentra todos sus chats.',
          },
          {
            q: '¿Los chats fijados o archivados pierden su proyecto?',
            a: 'No. Los chats fijados y archivados conservan su proyecto.',
          },
        ],
      },
      offline: {
        label: 'Sin conexión y privado',
        metaTitle: 'Chat de IA sin conexión para Mac, en modo avión — Witlet',
        description:
          'Tras descargar un modelo, Witlet chatea en tu Mac sin conexión a internet. Chats, documentos, imágenes y dictado se quedan en tu Mac. Sin cuenta.',
        title: 'Chat de IA que funciona sin conexión en tu Mac',
        intro:
          'Witlet descarga un modelo de IA una vez y luego lo ejecuta en tu Mac. Activa el modo avión y el chat sigue respondiendo. Tus chats, documentos, imágenes y dictado se quedan en tu Mac, y no hay ninguna cuenta.',
        rows: [
          ['Chat', 'Se ejecuta en tu Mac, también en modo avión'],
          ['Cuenta', 'Ninguna'],
          ['Se queda en tu Mac', 'Los chats, los documentos, las imágenes, el texto enviado desde otras apps y el dictado'],
          [
            'Usa la red para',
            'Descargar el modelo que elegiste y, como máximo una vez al día, una pequeña lista firmada de modelos, además de «Ayuda y soporte» cuando lo usas',
          ],
          ['Origen de los modelos', 'Hugging Face, fijados a una versión concreta y comprobados tras la descarga'],
          [
            'Eliminarlo todo',
            'Configuración ▸ General ▸ Eliminar todos los datos, que antes te ofrece exportar tus chats',
          ],
        ],
        steps: [
          'Descarga Witlet en la Mac App Store y termina la configuración, que descarga un modelo.',
          'Desactiva el Wi-Fi o activa el modo avión.',
          'Sigue chateando. El chat indica «Sin conexión»: nada sale de tu Mac.',
        ],
        faq: [
          {
            q: '¿Cuándo usa Witlet internet?',
            a: 'Para descargar un modelo que hayas elegido y, como máximo una vez al día y si tienes conexión, para obtener una pequeña lista firmada de modelos. Esa solicitud no envía nada sobre ti ni sobre tu Mac. Los enlaces a la política de privacidad, las condiciones y la página de soporte se abren en tu navegador. «Ayuda y soporte» se conecta cuando lo abres, para enviar tu informe y recibir respuestas.',
          },
          {
            q: '¿En qué se diferencia de un chatbot en línea?',
            a: 'Un chatbot en línea funciona en equipos ajenos, así que lo que escribes sale de tu Mac. Witlet ejecuta el modelo en tu Mac y, tras la descarga, funciona sin conexión.',
          },
          {
            q: '¿Dónde se guardan mis chats?',
            a: 'En tu Mac, dentro de la app. Witlet no los sube ni los sincroniza. Al eliminar un chat, se quita de la app.',
          },
        ],
      },
    },
  },
};
