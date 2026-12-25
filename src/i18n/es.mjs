export default {
  lang: 'es',
  name: 'Español',
  ogLocale: 'es_MX',
  meta: {
    title: 'Chilpa · Reproductor de música bit-perfect para Linux, Windows y macOS',
    description:
      'Reproductor de escritorio y gestor de biblioteca de código abierto en Rust y Qt 6 para Linux, Windows y macOS. Salida directa al DAC, DSD nativo, taxonomía de géneros, Jellyfin, Plex, Navidrome, DSP paramétrico y plugins en sandbox. Sin telemetría.',
    ogImageAlt: 'Logotipo de Chilpa: una avispa con audífonos junto al nombre CHILPA',
  },
  nav: {
    label: 'Principal',
    features: 'Funciones',
    specs: 'Ficha técnica',
    plugins: 'Plugins',
    downloads: 'Descargas',
    story: 'Historia',
    github: 'Código en GitHub',
    reddit: 'Chilpa en Reddit (r/Chilpa)',
    toDark: 'Modo oscuro',
    toLight: 'Modo claro',
    language: 'Idioma',
  },
  hero: {
    title: 'Tu música, bit\u2011perfect.',
    titleLine2: 'Biblioteca local y tus propios servidores.',
    lead: 'Reproductor de escritorio abierto en Rust y Qt 6 diseñado para colecciones grandes. Salida directa al DAC, DSD nativo, taxonomía jerárquica de géneros, Jellyfin, Plex y Navidrome, DSP paramétrico en tiempo real y plugins en sandbox. Libre, MIT, offline-first.',
    download: 'Descargar',
  },
  features: {
    title: 'Funciones',
    tabs: [
      { id: 'bit-perfect', label: 'Bit-perfect y HiFi Wizard' },
      { id: 'genres', label: 'Géneros y Taxonomía' },
      { id: 'refine', label: 'Biblioteca y Refine' },
      { id: 'servers', label: 'Artistas y Servidores' },
      { id: 'devices', label: 'Device Sync' },
      { id: 'immersive', label: 'Inmersiva y Letras' },
      { id: 'dsp', label: 'DSP y Ecualizador' },
    ],
    bitPerfect: {
      title: 'Ruta de señal exacta, verificada en tu DAC real.',
      body: 'El diálogo de salida muestra el formato real que llega a tu hardware y si hubo algún procesamiento. HiFi Wizard inspecciona tu DAC y te da los pasos exactos de configuración — sin tocar el audio del sistema a tus espaldas.',
      bullets: [
        { strong: 'Linux:', text: 'ALSA directo <code>hw:</code> con reserva por D-Bus, PipeWire exclusivo y DSD nativo, JACK, PulseAudio.' },
        { strong: 'Windows y macOS:', text: 'WASAPI compartido o exclusivo, host ASIO aislado fuera de proceso y CoreAudio en Hog Mode.' },
        { strong: 'Físico y Hi-Res:', text: 'DSD64–512 nativo, DoP, imágenes SACD ISO estéreo y CD de audio (CD-DA).' },
      ],
      captions: {
        signalPath: 'Audio y salida — ruta de señal en vivo, procesamiento activo y lectura del endpoint.',
        hifiWizard: 'HiFi Wizard — sondea capacidades reales del DAC y muestra cada paso antes.',
      },
    },
    genres: {
      title: 'Taxonomía real de géneros, sin modificar tus etiquetas.',
      body: 'Explora tu colección a través de un grafo estructurado de géneros con linajes padre, subgéneros, resolución de alias y distancia entre géneros — respaldado por más de 1,180 artes curados. Derivado en solo lectura desde tus etiquetas; Chilpa nunca reescribe tus archivos.',
      bullets: [
        { strong: 'Jerarquía y linaje:', text: 'Navega desde géneros amplios hasta subgéneros específicos, o agrupa subgéneros bajo sus géneros padre.' },
        { strong: 'Resolución no destructiva:', text: 'Alias y variantes se resuelven automáticamente manteniendo intactos los tags de tus archivos.' },
        { strong: 'Exploración por distancia:', text: 'Descubre géneros cercanos y subgéneros reales dentro de tu colección, no listas planas de texto.' },
      ],
    },
    refine: {
      title: 'Un lenguaje de consulta, tres formas de trabajar con decenas de miles de pistas.',
      body: 'Haz clic en valores en Columnas, edita filas legibles en el panel Refine o escribe directo en la consola — los tres escriben la misma consulta. Soporta obras clásicas y composiciones, discos múltiples, ediciones de álbum, sellos y edición por lotes.',
      bullets: [
        { strong: 'Resolución transparente:', text: '"Leído como" muestra cuando el motor resolvió un compositor o alias, y te deja deshacerlo.' },
        { strong: 'Obras clásicas y ediciones:', text: 'Vista dedicada de Composiciones por compositor, periodo, forma y grabaciones, más waveform completa de búsqueda.' },
        { strong: 'Playlists inteligentes y estadísticas:', text: 'Guarda consultas como playlists inteligentes, exporta M3U8/XSPF/JSON y revisa tu historial y resúmenes locales.' },
      ],
      captions: {
        refine: 'Biblioteca y Refine — Columnas, filas legibles y consola escribiendo la misma consulta.',
        compositions: 'Composiciones — obras agrupadas por compositor, periodo, forma y grabaciones, con waveform completa.',
      },
    },
    servers: {
      title: 'Tus archivos locales y servidores propios en una sola biblioteca.',
      body: 'Conecta servidores Jellyfin, Plex, Navidrome, OpenSubsonic o DLNA junto a tus carpetas locales. Envía audio directo a renderers DLNA/UPnP y Chromecast sin exponer credenciales de origen.',
      bullets: [
        { strong: 'Cuatro protocolos integrados:', text: 'Calificaciones y favoritos bidireccionales, playlists y descargas offline.' },
        { strong: 'Páginas de artista completas:', text: 'Discografía, sellos, artistas relacionados, MusicBrainz, Discogs y soporte opcional de Beets.' },
        { strong: 'Scrobbling y presencia:', text: 'Last.fm, ListenBrainz, Koito, Libre.fm y Discord Rich Presence opcional.' },
      ],
    },
    devices: {
      title: 'Sincroniza tu DAP sin sufrir con MTP ni Android File Transfer.',
      body: 'Conecta tu reproductor por USB/MTP/ADB o inserta directo su microSD. Revisa un diff exacto de lo que se agregará o quitará antes de copiar, guarda historial por dispositivo y verifica los archivos transferidos contra corrupción.',
      bullets: [
        { strong: 'Tres transportes:', text: 'Volúmenes USB/SD montados, MTP (liberando bloqueos de KDE/GVfs limpiamente) y ADB.' },
        { strong: 'Explora y verifica:', text: 'Inspecciona álbumes, artistas, pistas y carpetas en el DAP con desglose de espacio por origen y vista previa de cambios.' },
      ],
    },
    immersive: {
      title: 'Layouts flexibles, letras traducidas y visualizadores por GPU.',
      body: 'Adapta el espacio de trabajo a tu manera — colapsa la barra lateral, mueve la barra de reproducción arriba, mantén letras sincronizadas con romanización y traducción en vivo, o cambia a modo inmersivo a pantalla completa.',
      bullets: [
        { strong: 'Letras sincronizadas y traducción:', text: 'Letras por línea y palabra (LRCLIB / embebidas) con romanización y traducción en línea.' },
        { strong: '7 visualizadores GPU y 37 temas:', text: 'Visualizadores <code>QQuickRhiItem</code> (cero consumo al ocultarlos), Mini Player y 5 temas WCAG / daltonismo.' },
        { strong: 'Teclado primero y 9 idiomas:', text: 'Paleta de comandos (<code>:seek</code>, <code>:loop</code>), atajos configurables y navegación <code>Vi</code> (<code>gg</code>, <code>5j</code>).' },
      ],
      captions: {
        immersive: 'Modo inmersivo — visualizador de espectro 3D acelerado por GPU con controles mínimos.',
        layout: 'Layout flexible — barra lateral colapsada, barra superior y letras en vivo con romanización y traducción.',
      },
    },
    dsp: {
      title: 'DSP local en tiempo real — bypass limpio cuando está apagado.',
      body: 'DSP completo en punto flotante ejecutándose en local con cambios en caliente sin clics y asignaciones por salida. Importa perfiles de audífonos y corrección de sala directo desde AutoEQ, EqualizerAPO o REW.',
      bullets: [
        { strong: 'EQ y Tono:', text: 'EQ paramétrico por canal, EQ gráfico de 5–32 bandas, shelves de graves/agudos y gráfica de respuesta en vivo.' },
        { strong: 'Estéreo y Dinámica:', text: 'Crossfeed, ancho M/S, balance, polaridad, retardo L/R, compresor, compuerta, expansor y limitador.' },
        { strong: 'Sonoridad:', text: 'Análisis ReplayGain y EBU R128 con rampa suave; DSD nativo y DoP omiten procesamiento.' },
      ],
    },
  },
  pillars: [
    {
      title: 'Velocidad nativa, huella medida',
      body: 'Escrito en Rust con interfaz Qt 6 / QML — sin navegador Electron ni demonios ocultos. Las compilaciones limpias en Linux se validan bajo un objetivo de &lt; 250 MiB de RSS en pruebas automáticas.',
    },
    {
      title: 'Cada plugin corre en un sandbox real',
      body: 'Las integraciones externas viven fuera del núcleo en WebAssembly (<code>wasmtime</code>) o sandboxes del sistema (<code>bubblewrap</code>, Flatpak Portal, macOS Seatbelt, Windows AppContainer) con permisos que apruebas.',
    },
    {
      title: 'Cero telemetría, firewall offline real',
      body: 'Cada servicio en línea (letras, MusicBrainz, Discogs, scrobbling, Discord) tiene su propio interruptor. El modo offline corta toda la red tanto en la capa HTTP de Rust como en Qt mientras lo local sigue sonando.',
    },
  ],
  specs: {
    title: 'Ficha técnica',
    rows: [
      {
        label: 'Salidas de audio',
        value:
          '<strong>Linux:</strong> ALSA directo <code>hw:</code> (reserva D-Bus, mezclador HW), PipeWire exclusivo y DSD nativo, PulseAudio, JACK · <strong>Windows:</strong> WASAPI (compartido/exclusivo), ASIO fuera de proceso · <strong>macOS:</strong> CoreAudio (Hog Mode)',
      },
      {
        label: 'Formatos y medios físicos',
        value:
          '<span class="spec-mono">FLAC · ALAC · WAV · AIFF · MP3 · AAC/MP4 · Vorbis · Opus · AC-3/E-AC-3 · DSD64–512 (DSF, DFF, DoP, PCM) · SACD ISO · CD de audio (Linux) · Radio ICY</span>',
      },
      {
        label: 'DSP y análisis',
        value:
          'EQ paramétrico (por canal), EQ gráfico 5–32 bandas, Crossfeed, ancho/retardo estéreo, Compresor/Gate/Limitador · Importación: <span class="spec-mono">AutoEQ / EqualizerAPO / REW</span> · <span class="spec-mono">ReplayGain</span> y <span class="spec-mono">EBU R128</span> · AutoMix BPM/tonalidad · Seek waveform',
      },
      {
        label: 'Servidores y envío',
        value:
          '<strong>Servidores integrados:</strong> Jellyfin, Plex, Navidrome, OpenSubsonic, DLNA MediaServer · <strong>Casting:</strong> DLNA/UPnP y Chromecast',
      },
      {
        label: 'Biblioteca, géneros y dispositivos',
        value:
          'SQLite local, grafo jerárquico de taxonomía de géneros (linaje, subgéneros, alias, distancia y 1,180+ artes curados, solo lectura sobre tags), obras clásicas y composiciones, ediciones de álbum, consultas Refine 3-en-1, editor de tags por lotes, sync USB/SD/MTP/ADB',
      },
      {
        label: 'Interfaz y accesibilidad',
        value:
          'Rust + Qt 6 / QML · Barra superior/inferior flexible y barra lateral colapsable · Romanización y traducción de letras en vivo · 7 visualizadores GPU (<code>QQuickRhiItem</code>) · Modos Mini e Inmersivo · 37 temas (5 WCAG/daltonismo + Auto) · 9 idiomas · Paleta de comandos y teclas Vi',
      },
      {
        label: 'Seguridad y licencia',
        value:
          'Licencia <code>MIT</code> · Cero telemetría · Firewall offline · Secretos AES-GCM en el llavero del sistema · Helper aislado <code>chilpa-web-sign-in</code>',
      },
    ],
  },
  plugins: {
    title: 'Plugins y SDK',
    intro:
      'Mantén el núcleo ligero y agrega solo las integraciones que necesitas. Cada plugin declara de antemano sus dominios de red y rutas de disco.',
    names: {
      nest: 'Chilpa Nest (estante de CDs y deck)',
      radio: 'Radio',
      podcasts: 'Podcasts',
      dsp: 'DSP y ecualizador',
      playlistImport: 'Importador de playlists',
      mood: 'Análisis de mood local (experimental)',
    },
    sdkTitle: 'Escribe tu propio plugin',
    sdkBody:
      'El SDK público documenta los contratos WASM y nativos en sandbox, declaración de permisos y hooks del motor de reproducción — desde integraciones externas hasta vistas completas como Chilpa Nest.',
    catalog: 'Catálogo oficial de plugins →',
    captions: {
      manager: 'Gestor de plugins — instala desde ZIP o repositorios y controla permisos por plugin.',
      nest: 'Chilpa Nest — estante virtual de CDs y deck hi-fi construido como plugin de Chilpa.',
    },
  },
  faq: {
    title: 'Preguntas frecuentes',
    storyLink: 'Leer la historia completa (2022–2026) →',
    items: [
      {
        q: '¿Chilpa es realmente libre y open source?',
        a: 'Sí. Licencia MIT para siempre. Sin tier de pago, sin cuenta en la nube y sin funciones bloqueadas. Un reporte de bug, un PR o un comentario valen lo mismo que {sponsors} o {kofi}.',
      },
      {
        q: '¿Necesito un servidor de música?',
        a: 'No. Chilpa es local-first: apunta a tus carpetas y escucha. Jellyfin, Plex, Navidrome, Subsonic y los plugins son completamente opcionales.',
      },
      {
        q: '¿Funciona en Windows y macOS?',
        a: 'Sí. Windows 10/11 de 64 bits (MSI y ZIP portable, WASAPI + ASIO), macOS 14+ (DMG para Apple Silicon e Intel, CoreAudio) y Linux (AppImage, Flatpak, .deb, .rpm, AUR, Gentoo).',
      },
      {
        q: '¿Chilpa está hecha con IA?',
        a: 'Sí — con mucha asistencia de IA bajo arquitectura humana, ADRs, linters arquitectónicos automáticos y revisión continua en hardware real. {aiLink}',
      },
      {
        q: '¿Qué hay del demonio headless y las apps móviles?',
        a: 'Ambos están en el roadmap y llegarán juntos, para controlar Chilpa entre dispositivos usando estándares abiertos sin depender de protocolos *-connect propietarios.',
      },
      {
        q: '¿Qué pasó con QBZ?',
        a: 'Chilpa es el sucesor independiente y multifuente construido a partir de las lecciones y el feedback de la comunidad de {qbz}. {timelineLink}',
      },
    ],
    aiLink: 'Leer la nota completa de transparencia →',
    timelineLink: 'Ver la línea de tiempo completa →',
  },
  platforms: {
    title: 'Descargas',
    allPackagesLink: 'Todos los paquetes, notas de versión y SHA-256 →',
    moreOptions: 'Más opciones de descarga para {platform}',
    linuxDrawerTitle: 'Paquetes y repositorios para Linux',
    directDownloads: 'Descargas directas',
    stores: 'Repositorios y tiendas',
    recommended: 'Recomendado',
    download: 'Descargar',
    downloadArch: 'Descargar {format} para {arch}',
    flathubNote:
      'El Flatpak sale del repositorio propio de Chilpa. Chilpa se enviará a Flathub cuando la aplicación esté más madura y estable.',
    terminalTitle: 'Instala desde la terminal (Linux y macOS)',
    quarantineTitle: 'macOS bloquea el DMG o Chilpa',
    quarantineNote:
      'Apple todavía no notariza Chilpa, así que macOS puede negarse a abrirlo la primera vez, y algunas versiones tampoco abren el DMG. Permítelo de cualquiera de estas formas:',
    quarantineTerminal: 'Desde la terminal',
    quarantine: { dmg: 'El DMG no abre', installer: 'Instalaste con el script', manual: 'Instalaste desde DMG o ZIP' },
    quarantineSettings: 'Desde Ajustes del Sistema',
    quarantineSteps: [
      'Abre el DMG o Chilpa una vez y cierra el aviso. No lo muevas a la Papelera.',
      'Entra a Ajustes del Sistema > Privacidad y seguridad y baja hasta Seguridad.',
      'Junto al mensaje sobre Chilpa, elige Abrir de todos modos y confirma con tu contraseña. El botón dura cerca de una hora después del intento.',
      'Si macOS bloquea Chilpa después del DMG, repite los pasos con la app.',
    ],
    copy: 'Copiar',
    copied: 'Copiado',
    unavailable: 'Los paquetes están en la página de releases en GitHub.',
    toReleases: 'Releases en GitHub',
    supportCopy:
      'Chilpa es libre y MIT para siempre. Si se gana un lugar en tu equipo de escucha, puedes apoyar su desarrollo.',
    sponsorsBtn: 'GitHub Sponsors',
    kofiBtn: 'Ko-fi',
    changes: 'Cambios entre versiones',
    from: 'de',
    to: 'a',
    allReleases: 'Ver todos los releases en GitHub →',
    noNotes: 'Este release no tiene notas.',
  },
  downloads: {
    slug: 'descargas',
    title: 'Descargar Chilpa',
    metaTitle: 'Descargar Chilpa para Windows, macOS y Linux',
    metaDescription:
      'Descarga Chilpa, reproductor de música de código abierto: instalador MSI y ZIP portable para Windows, DMG para macOS (Apple Silicon e Intel), AppImage, .deb, .rpm, Flatpak, AUR y Gentoo para Linux. Con sumas SHA-256 e historial de cambios.',
    releaseNotes: 'Notas de la versión',
    checksums: 'Sumas SHA-256',
    terminal: 'Instalar desde la terminal (Linux y macOS)',
    category: 'Reproductor de música',
  },
  story: {
    slug: 'historia',
    title: 'De un script de terminal a Chilpa.',
    metaTitle: 'Historia y transparencia sobre IA · Chilpa',
    metaDescription:
      'Por qué existe Chilpa, cuatro años de evolución desde qobuz-dl y QBZ hasta una arquitectura limpia en Rust + Qt 6, y un relato honesto sobre el uso de IA.',
    deck: 'Por qué existe Chilpa, cómo cuatro años de experimentos de audio llevaron a una arquitectura limpia en Rust + Qt 6, y un relato honesto sobre cómo se usa IA en el código.',
    timelineHeading: 'El camino de cuatro años (2022–2026)',
    posterCaption: 'De qobuz-dl a Chilpa (2022–2026) · Clic en la imagen para verla en grande',
    zoomBtn: 'Ampliar',
    rawImage: 'Abrir imagen original ↗',
    textVersionSummary: 'Leer versión en texto de la línea de tiempo (accesible)',
    timelineItems: [
      {
        year: '2022',
        title: 'El origen — qobuz-dl:',
        body: 'Descargas manuales de playlists por terminal; desarrollo 100% tradicional a mano, cero IA.',
      },
      {
        year: 'Ago 2024',
        title: 'Mini API en Python:',
        body: 'Controlador de audio en CLI escrito a mano (cli_player.py) para reproducir, saltar y pausar desde la terminal.',
      },
      {
        year: '2025',
        title: 'Reescritura en Rust y ALSA directo:',
        body: 'Reescritura del backend en Rust para aprender el lenguaje y lograr reproducción directa por ALSA 24-bit/96kHz viendo los LEDs del DAC.',
      },
      {
        year: 'Ene 2026',
        title: 'Nace QBZ (Tauri):',
        body: 'Primera interfaz gráfica de escritorio asistida por agentes sobre el backend de audio en Rust.',
      },
      {
        year: 'Mar–Jul 2026',
        title: 'La etapa en Slint:',
        body: 'Migración a Slint y 3 semanas construyendo drag-and-drop a medida justo antes de que saliera soporte nativo — frustración y reinicio.',
      },
      {
        year: 'Ago 2026',
        title: 'Pivote a Qt 6:',
        body: 'Cambio completo a Qt 6 por rendimiento nativo, estabilidad y madurez en escritorio.',
      },
      {
        year: 'Sep 2026',
        title: 'Pre-C&D amistoso y diseño de sistemas:',
        body: 'QBZ se detiene; paso de código directo a ADRs, grafos de dependencias, especificaciones y roadmaps.',
      },
      {
        year: '29 Oct 2026',
        title: 'Chilpa v0.1.1:',
        body: 'Renacimiento desde cero, local-first, modular y audiófilo, con motor bit-perfect y SDK abierto de plugins.',
      },
    ],
    whyHeading: '¿Por qué hacer Chilpa?',
    whyParagraphs: [
      'Podría empezar el discurso como todos: "No había una aplicación así y decidí hacer la mía". Lo cierto es que hoy el mercado de apps de música es enorme; cada semana aparecen nuevas, unas con una función y otras con otra. Chilpa existe porque cuando murió {qbz}, mi TDAH se quedó sin hiperfoco, y no es bonito que a una persona con TDAH le quiten su hiperfoco de golpe.',
      'La segunda razón, igual de importante: QBZ no solo mostró que había un vacío que llenar, también reunió una cantidad extraordinaria de feedback real de la comunidad, trazas de hardware y reportes de bugs. Ignorar ese know-how habría sido casi un pecado. Las empresas pagan por la retroalimentación que QBZ recibió de sus usuarios y muchas deciden ignorarlos. En el software libre hacemos las cosas distinto.',
      'Chilpa es y será siempre libre y MIT. Aunque haya sponsors o donaciones, jamás tendrá un tier ni funciones premium. Un comentario, un donativo, una traducción, un PR o un issue tienen exactamente el mismo valor.',
    ],
    aiHeading: '¿Chilpa está hecha con IA?',
    yes: 'Sí.',
    aiParagraphs: [
      '{yes} Chilpa está hecha con mucha asistencia de agentes de IA, mientras que el diseño del software, las decisiones de producto, los ADRs y la arquitectura son humanos.',
      'Cuando empecé {qbz} era para mí: primero un cliente pequeño en CLI basado en downloaders de Python, luego una API y después una migración a Rust escrita a mano como POC y hobby. Cuando los LLMs llegaron al mainstream desempolvé el proyecto y en nueve meses se volvió un reproductor open source de referencia — aproximadamente mitad núcleo escrito a mano y mitad evolución asistida por IA.',
      'No es un proyecto de fin de semana, y aun teniendo el código de QBZ no lo volqué en un prompt para pedir una copia. Cada crate se rige por ADRs, linters arquitectónicos automáticos, límites de memoria, pruebas de protocolo sans-I/O y suites QML, y se refactoriza, revisa y prueba continuamente con DACs reales.',
      'Los textos en inglés y español los reviso directamente, y contribuidores nativos han revisado chino tradicional y alemán. Las demás traducciones empezaron asistidas por IA y cualquier corrección nativa es bienvenida. Las contribuciones comunitarias con IA también lo son; {contributing} explica cómo declarar los modelos usados.',
      'Entre los agentes usados están Opus, Fable, Astra, Sol, Kimi 3 y Neon. No hay una proporción fija; cambia según la versión y el trabajo de cada semana.',
    ],
    backHome: '← Volver a Chilpa',
  },
  privacy: {
    slug: 'privacidad',
    title: 'Política de privacidad',
    metaTitle: 'Política de privacidad · Chilpa',
    metaDescription:
      'Cómo manejan Chilpa y chilpa.app las peticiones de red, los servicios opcionales, las analíticas web sin cookies y el modo offline. Cero telemetría en la app.',
    updated: 'Última actualización: diciembre de 2026',
    deck: 'Chilpa no tiene telemetría, ni cuentas de usuario ni rastreo. Esta página documenta cada petición de red que hace la app de escritorio y qué se recopila en chilpa.app.',
    websiteHeading: '1. El sitio web (chilpa.app y pkgs.chilpa.app)',
    websiteParagraphs: [
      'El sitio web no usa cuentas, anuncios ni cookies de rastreo. Lo único que guarda en tu navegador es tu preferencia de tema e idioma en localStorage (chilpa-theme y chilpa-lang), datos que nunca salen de tu equipo.',
      'Para conocer visitas agregadas sin rastrear personas, chilpa.app carga dos servicios de analítica sin cookies enfocados en privacidad: {umami} y {goatcounter}. Ambos recogen métricas agregadas (como ruta visitada, referente, país y familia básica de navegador/sistema) sin rastreo entre sitios ni perfiles personales.',
      'El sitio y los repositorios de paquetes (chilpa.app y pkgs.chilpa.app) se sirven mediante GitHub Pages y Cloudflare. No guardamos logs propios de visitantes ni activamos observabilidad adicional; únicamente aplica el manejo HTTP estándar por defecto de Cloudflare y GitHub para entregar archivos y mitigar abuso.',
    ],
    appHeading: '2. La aplicación de escritorio Chilpa',
    appParagraphs: [
      'La aplicación de escritorio tiene cero telemetría: sin analíticas, sin reportes de uso, sin reportes de fallos y sin identificadores de usuario ni de instalación. Tu biblioteca musical, historial de escucha, playlists, presets de DSP y ajustes permanecen en tu equipo.',
      'El modo offline bloquea toda salida de red de Chilpa y sus plugins tanto en la capa HTTP de Rust como en Qt (incluidas redirecciones). La reproducción local, el DSP y las portadas o letras en caché siguen funcionando.',
    ],
    servicesHeading: '3. Servicios opcionales propios de Chilpa',
    servicesIntro:
      'Algunas funciones opcionales usan endpoints sin estado operados por Chilpa. Las compilaciones oficiales firman las peticiones a api.chilpa.app y lyrics.chilpa.app con una clave compartida de compilación (sin ID de usuario, cuenta ni instalación). Como cualquier servidor detrás de Cloudflare, reciben tu IP en tránsito; no almacenamos logs propios ni perfiles de usuarios ni tenemos observabilidad activada en Cloudflare.',
    tableHeaders: ['Servicio', 'Para qué sirve', 'Qué envía', 'Cómo desactivarlo'],
    servicesRows: [
      [
        '<code>api.chilpa.app</code>',
        'Biografías, artistas similares, portadas de radio, scrobbling a Last.fm, búsquedas en Discogs, firmas de directorio de podcasts y lecturas de plugins',
        'Nombres de artista/pista, texto de búsqueda en Discogs, tu sesión de Last.fm (solo al hacer scrobble)',
        'Interruptor Proxy de Chilpa',
      ],
      [
        '<code>lyrics.chilpa.app</code>',
        'Búsqueda de letras (solo si el archivo o fuente no tiene), traducción, pronunciación y reporte manual de letra incorrecta',
        'Título, artista, álbum, ISRC, MusicBrainz ID, duración e idioma; líneas de letra para traducción/pronunciación',
        'Interruptores de letras, API de letras, traducir letras y pronunciación',
      ],
      [
        '<code>chilpa.app</code>',
        'Imágenes predeterminadas de géneros, verificadas contra un digest SHA-256 incluido en la app',
        'Nombre del archivo de imagen',
        'Modo offline',
      ],
    ],
    thirdPartyHeading: '4. Servicios de terceros y acciones manuales del usuario',
    thirdPartyItems: [
      '<strong>Metadatos y portadas:</strong> MusicBrainz, Cover Art Archive, Wikidata/Wikimedia Commons y Discogs (cada uno con su interruptor en Ajustes › Integraciones).',
      '<strong>Scrobbling:</strong> no se envía nada hasta que conectes una cuenta. Soporta Last.fm (vía <code>api.chilpa.app</code>), ListenBrainz, Libre.fm, GNU FM y Koito.',
      '<strong>Actualizaciones y catálogos de plugins:</strong> API de GitHub para comprobar versiones/notas (desactivable) y <code>raw.githubusercontent.com</code> (o cualquier URL de catálogo que agregues) para índices de plugins. Los paquetes se verifican contra su hash SHA-256.',
      '<strong>Plugins de terceros:</strong> cada plugin corre en un sandbox WebAssembly o del sistema operativo y solo puede acceder a los hosts que declara y apruebas. Desactivar un plugin corta su acceso a red. Consulta el README de cada plugin para ver a qué servicios externos se conecta.',
      '<strong>Subidas públicas (solo manuales):</strong> pulsar <em>Upload (public)</em> en diagnósticos sube el paquete de logs que revisaste a <code>bpa.st</code> (expira en 7 días). Activar <em>Upload covers to Litterbox</em> sube temporalmente la portada a <code>litterbox.catbox.moe</code> para Discord Rich Presence.',
      '<strong>Instalación opcional de Beets:</strong> al pulsar <em>Download and install</em> descarga los paquetes de Beets desde PyPI y verifica sus hashes.',
      '<strong>Solo red local:</strong> Discord Rich Presence (IPC local, apagado por defecto), casting DLNA/Chromecast y tus propios servidores (Jellyfin, Plex, Navidrome, Subsonic, DLNA) solo se comunican con tu red local o las direcciones que configures.',
    ],
    contactHeading: '5. Contacto',
    contactBody:
      'Cualquier duda o consulta de privacidad puede abrirse en {issues} o {discussions}. El desglose técnico completo en el repositorio también se mantiene en {privacyDoc}.',
    backHome: '← Volver a Chilpa',
    seeTerms: 'Leer Términos de servicio →',
  },
  terms: {
    slug: 'terminos',
    title: 'Términos de servicio',
    metaTitle: 'Términos de servicio · Chilpa',
    metaDescription:
      'Licencia MIT para la aplicación de escritorio Chilpa, uso razonable de los servicios gratuitos bajo chilpa.app, plugins de terceros y aviso de seguridad de audio.',
    updated: 'Última actualización: diciembre de 2026',
    deck: 'Términos claros y directos que cubren la aplicación de escritorio open source y los endpoints gratuitos operados bajo chilpa.app.',
    sections: [
      {
        heading: '1. El software de escritorio (Licencia MIT)',
        paragraphs: [
          'Chilpa es software libre y de código abierto distribuido bajo la {license}. Puedes usar, copiar, modificar y distribuir el software conforme a dicha licencia.',
          'Tal como establece la Licencia MIT, el software se entrega "TAL CUAL" ("AS IS"), sin garantía de ningún tipo, expresa ni implícita, incluidas las garantías de comerciabilidad, adecuación a un fin particular y no infracción. Los autores y titulares de derechos no son responsables de reclamaciones, daños ni responsabilidades derivadas del uso del software.',
        ],
      },
      {
        heading: '2. Servicios gratuitos alojados (chilpa.app)',
        paragraphs: [
          'El sitio web (chilpa.app), los repositorios de paquetes (pkgs.chilpa.app) y los endpoints opcionales de apoyo (api.chilpa.app y lyrics.chilpa.app) se ofrecen de forma gratuita bajo el principio de mejor esfuerzo, sin garantía de disponibilidad ni SLA.',
          'Podemos limitar la tasa de peticiones, restringir o bloquear abuso automatizado, scraping o tráfico excesivo para mantener estos servicios en capa gratuita disponibles para todos, así como modificar o retirar cualquier endpoint en cualquier momento. Chilpa sigue funcionando en modo offline independientemente de estos servicios.',
        ],
      },
      {
        heading: '3. Tu contenido y servicios externos',
        paragraphs: [
          'Chilpa es un reproductor y gestor de biblioteca neutral y local-first. Chilpa no aloja, vende ni distribuye música protegida por derechos de autor.',
          'Eres el único responsable de los archivos que reproduces, de los servidores propios que conectas y de cumplir las leyes de propiedad intelectual y los términos de servicio de cualquier servicio externo al que decidas acceder.',
        ],
      },
      {
        heading: '4. Plugins de terceros',
        paragraphs: [
          'Los plugins oficiales se mantienen en el catálogo de Chilpa; los plugins de terceros son desarrollados y mantenidos por autores independientes. Aunque Chilpa aísla los plugins en WebAssembly o sandboxes del sistema operativo con aprobación explícita de permisos, instalar y usar plugins de terceros corre bajo tu criterio y responsabilidad.',
        ],
      },
      {
        heading: '5. Seguridad de audio y hardware',
        paragraphs: [
          'Los modos de salida bit-perfect (como ALSA directo, PipeWire exclusivo, WASAPI exclusivo, ASIO o CoreAudio Hog Mode) y el procesamiento DSP pueden omitir el mezclador de volumen del sistema y enviar señal digital a escala completa (100%) directo a tu DAC o amplificador. Verifica siempre el volumen físico de tu equipo antes de reproducir para proteger tus oídos y hardware.',
        ],
      },
      {
        heading: '6. Marcas de terceros',
        paragraphs: [
          'Todos los nombres de productos, logotipos y marcas de terceros mencionados en este sitio o dentro de Chilpa (sistemas operativos, servidores de medios, equipos de audio y servicios externos) pertenecen a sus respectivos titulares y no implican afiliación ni respaldo.',
        ],
      },
      {
        heading: '7. Cambios y contacto',
        paragraphs: [
          'Estos términos pueden actualizarse conforme evolucione Chilpa; la versión vigente siempre estará publicada en esta página. Cualquier consulta puede abrirse en {issues} o {discussions}.',
        ],
      },
    ],
    backHome: '← Volver a Chilpa',
    seePrivacy: 'Leer Política de privacidad →',
  },
  footer: {
    source: 'GitHub',
    discussions: 'Discussions',
    reddit: 'Reddit',
    sponsors: 'Sponsors',
    kofi: 'Ko-fi',
    story: 'Historia',
    downloads: 'Descargas',
    privacy: 'Privacidad',
    terms: 'Términos',
  },
  lightbox: {
    label: 'Vista ampliada de captura',
    close: 'Esc / Cerrar',
  },
  notFound: 'Esta página no existe.',
  captures: {
    pending: 'Captura pendiente · {name}',
    'hero-split': {
      name: 'Ventana principal (claro y oscuro)',
      alt: 'Pantalla de inicio de Chilpa dividida en diagonal entre modo oscuro y claro, mostrando álbumes recientes, playlists, pistas más escuchadas y barra de reproducción',
    },
    'main-window': {
      name: 'Ventana principal',
      alt: 'Ventana principal de Chilpa: inicio con los discos agregados y escuchados hace poco, la barra lateral y el reproductor con un disco sonando',
    },
    'signal-path': {
      name: 'Ruta de señal de audio y salida',
      alt: 'Diálogo Audio and output mostrando la ruta de señal en vivo, normalización, preset DSP, formato de salida y lectura del endpoint',
    },
    'output-indicator': {
      name: 'Indicador de salida',
      alt: 'Indicador de salida del reproductor: un archivo DSD256 local sale nativo a un DAC Fosi Audio ZH3 por ALSA directo, marcado bit-perfect',
    },
    'hifi-wizard': {
      name: 'HiFi Wizard',
      alt: 'HiFi Wizard en el paso Review & Apply, con los comandos de PipeWire para el DAC detectado, que Chilpa nunca escribe por su cuenta',
    },
    'genres-metal': {
      name: 'Géneros › Rock › Metal',
      alt: 'Vista de Géneros de Chilpa para Rock › Metal con cabecera curada, explorador circular de subgéneros y álbumes de la biblioteca',
    },
    'library-refine': {
      name: 'Biblioteca con Refine abierto',
      alt: 'Biblioteca con Refine abierto: una condición sobre un campo de la biblioteca y los discos que la cumplen',
    },
    compositions: {
      name: 'Composiciones',
      alt: 'Vista de Composiciones agrupando obras clásicas por compositor, periodo, forma y número de grabaciones, con waveform de búsqueda a todo lo ancho',
    },
    'artist-page': {
      name: 'Página de artista',
      alt: 'Página de artista con sus pistas populares, el último lanzamiento y el panel Network con sellos y artistas similares',
    },
    devices: {
      name: 'Device Sync',
      alt: 'Vista de Device Sync con un FiiO M21 conectado por USB, desglose de espacio por origen y rejilla de álbumes en el reproductor',
    },
    'immersive-terrain': {
      name: 'Visualizador inmersivo 3D',
      alt: 'Vista inmersiva a pantalla completa con visualizador 3D wireframe de espectro de audio y controles mínimos',
    },
    'layout-lyrics': {
      name: 'Layout flexible y letras traducidas',
      alt: 'Espacio de trabajo de Chilpa con barra lateral colapsada, barra de reproducción arriba y panel derecho de letras con japonés, romanización y traducción al español',
    },
    immersive: {
      name: 'Vista inmersiva',
      alt: 'Vista inmersiva: la línea actual de la letra junto a la portada, sobre un fondo tomado de ella',
    },
    'dsp-eq': {
      name: 'EQ Paramétrico de Chilpa DSP',
      alt: 'Ventana de Chilpa DSP mostrando la curva de ecualización paramétrica para el preset Sennheiser HD650 y los filtros activos',
    },
    'plugins-manager': {
      name: 'Gestor de plugins',
      alt: 'Ajustes › Plugins listando plugins oficiales y de terceros con instalación desde ZIP y gestión de repositorios',
    },
    'plugin-chilpa-nest': {
      name: 'Plugin Chilpa Nest',
      alt: 'Plugin Chilpa Nest mostrando un estante virtual de lomos de CD, portada abierta y deck hi-fi de reproducción',
    },
    'timeline-2022-2026': {
      name: 'Infografía línea de tiempo 2022–2026',
      alt: 'Infografía: De qobuz-dl a Chilpa — 4 años de evolución de un reproductor de audio bit-perfect (2022–2026), desde Python y Rust con ALSA directo pasando por QBZ (Tauri, Slint, Qt 6) y ADRs hasta Chilpa v0.1.1',
    },
    'settings-privacy': {
      name: 'Ajustes › Integraciones',
      alt: 'Ajustes con el modo offline encendido: el proxy de Chilpa y el scrobbling quedan deshabilitados',
    },
  },
}
