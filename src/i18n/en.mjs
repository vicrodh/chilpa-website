export default {
  lang: 'en',
  name: 'English',
  ogLocale: 'en_US',
  meta: {
    title: 'Chilpa · Bit-perfect music player for Linux, Windows and macOS',
    description:
      'Open-source Rust and Qt 6 desktop music player and library manager for Linux, Windows and macOS. Direct DAC output, native DSD, genre taxonomy, Jellyfin, Plex, Navidrome, parametric DSP and sandboxed plugins. Zero telemetry.',
    ogImageAlt: 'Chilpa logo: a wasp wearing headphones beside the name CHILPA',
  },
  nav: {
    label: 'Main',
    features: 'Features',
    specs: 'Specs',
    plugins: 'Plugins',
    downloads: 'Downloads',
    story: 'Story',
    github: 'Source on GitHub',
    reddit: 'Chilpa on Reddit (r/Chilpa)',
    toDark: 'Dark mode',
    toLight: 'Light mode',
    language: 'Language',
  },
  hero: {
    title: 'Your music, bit\u2011perfect.',
    titleLine2: 'Local libraries and your own servers.',
    lead: 'Open-source Rust and Qt 6 desktop player built for large collections. Direct DAC output, native DSD, hierarchical genre taxonomy, Jellyfin, Plex and Navidrome, real-time parametric DSP and sandboxed plugins. Free, MIT, offline-first.',
    download: 'Download',
  },
  features: {
    title: 'Features',
    tabs: [
      { id: 'bit-perfect', label: 'Bit-perfect & HiFi Wizard' },
      { id: 'genres', label: 'Genres & Taxonomy' },
      { id: 'refine', label: 'Library & Refine' },
      { id: 'servers', label: 'Artists & Servers' },
      { id: 'devices', label: 'Device Sync' },
      { id: 'immersive', label: 'Immersive & Lyrics' },
      { id: 'dsp', label: 'DSP & Equalizer' },
    ],
    bitPerfect: {
      title: 'Exact signal path, probed on your actual DAC.',
      body: 'The output dialog reports the real format reaching your hardware and whether any processing occurred. HiFi Wizard probes your DAC and hands you exact configuration steps — never mutating system audio silently.',
      bullets: [
        { strong: 'Linux:', text: 'Direct ALSA <code>hw:</code> with D-Bus reservation, PipeWire exclusive &amp; native DSD, JACK, PulseAudio.' },
        { strong: 'Windows & macOS:', text: 'WASAPI shared/exclusive, isolated out-of-process ASIO host, CoreAudio Hog Mode.' },
        { strong: 'Physical & Hi-Res:', text: 'Native DSD64–512, DoP, SACD ISO stereo images and Audio CD-DA.' },
      ],
      captions: {
        signalPath: 'Audio & output — live signal path, active processing and endpoint readback.',
        hifiWizard: 'HiFi Wizard — probes real DAC capabilities and shows every step first.',
      },
    },
    genres: {
      title: 'Real genre taxonomy, derived without touching your tags.',
      body: 'Explore your collection through a structured genre graph with parent lineages, subgenres, alias resolution and related-genre distance — backed by over 1,180 curated genre artworks. Derived read-only from your existing tags; Chilpa never rewrites your files.',
      bullets: [
        { strong: 'Hierarchy & lineage:', text: 'Browse broad genres down to specific subgenres, or roll subgenres up cleanly under their parents.' },
        { strong: 'Non-destructive resolution:', text: 'Aliases and variants map automatically while keeping your original file tags untouched.' },
        { strong: 'Discovery by distance:', text: 'Navigate adjacent genres and subgenres across your actual library rather than flat text lists.' },
      ],
    },
    refine: {
      title: 'One query language, three ways to work with tens of thousands of tracks.',
      body: 'Click values in Columns, edit readable rows in the Refine panel, or type directly in the console — all three write the same query. Supports classical works and compositions, multi-disc sets, album editions, labels and batch metadata editing.',
      bullets: [
        { strong: 'Transparent resolution:', text: '"Read as" shows when the engine matched a composer or alias, and lets you undo it.' },
        { strong: 'Classical works & editions:', text: 'Dedicated Compositions view by composer, period, form and recording count alongside full-width seek waveform.' },
        { strong: 'Smart playlists & stats:', text: 'Save queries as smart playlists, export M3U8/XSPF/JSON, and review local listening history and recaps.' },
      ],
      captions: {
        refine: 'Library & Refine — Columns, readable rows and console writing the exact same query.',
        compositions: 'Compositions — works grouped by composer, period, form and recordings, with full-width seek waveform.',
      },
    },
    servers: {
      title: 'Your local files and self-hosted servers in one unified library.',
      body: 'Connect Jellyfin, Plex, Navidrome, OpenSubsonic or DLNA servers alongside local folders. Cast directly to DLNA/UPnP renderers and Chromecast without exposing origin credentials.',
      bullets: [
        { strong: 'Four server protocols built-in:', text: 'Bidirectional ratings/favorites, playlists and offline downloads.' },
        { strong: 'Rich artist pages:', text: 'Discography, labels, related artists, MusicBrainz, Discogs and optional Beets.' },
        { strong: 'Scrobbling & Presence:', text: 'Last.fm, ListenBrainz, Koito, Libre.fm and opt-in Discord Rich Presence.' },
      ],
    },
    devices: {
      title: 'Sync your DAP without MTP or Android File Transfer headaches.',
      body: 'Plug in your player over USB/MTP/ADB or insert its microSD card directly. Review an exact diff of what will be added or removed before copying, keep per-device history, and verify transferred files for corruption.',
      bullets: [
        { strong: 'Three transports:', text: 'Mounted USB/SD volumes, MTP (releasing KDE/GVfs locks cleanly) and ADB.' },
        { strong: 'Browse & verify:', text: 'Inspect albums, artists, tracks and folders on the DAP with per-source space accounting and diff preview.' },
      ],
    },
    immersive: {
      title: 'Flexible layouts, translated lyrics and GPU visualizers.',
      body: 'Adapt the workspace to how you listen — collapse the sidebar, move the playback bar to the top, keep synced lyrics open with live romanization and translation, or switch to full-screen immersive visualizers.',
      bullets: [
        { strong: 'Synced lyrics & translation:', text: 'Line- and word-synced lyrics (LRCLIB / embedded) with inline romanization and translation.' },
        { strong: '7 GPU visualizers & 37 themes:', text: 'Zero-idle-work <code>QQuickRhiItem</code> visualizers, Mini Player and 5 WCAG / colorblind themes.' },
        { strong: 'Keyboard-first & 9 languages:', text: 'Command palette (<code>:seek</code>, <code>:loop</code>), configurable shortcuts and <code>Vi</code> navigation (<code>gg</code>, <code>5j</code>).' },
      ],
      captions: {
        immersive: 'Immersive mode — GPU-accelerated 3D spectrum visualizer with minimal transport controls.',
        layout: 'Flexible layout — collapsed sidebar, top playback bar and live lyrics with romanization & translation.',
      },
    },
    dsp: {
      title: 'Real-time local DSP — zero-touch bypass when off.',
      body: 'Full floating-point DSP running locally with click-free hot-swapping and per-output assignments. Import headphone and room-correction profiles directly from AutoEQ, EqualizerAPO or REW.',
      bullets: [
        { strong: 'EQ & Tone:', text: 'Per-channel parametric EQ, 5–32 band graphic EQ, bass/treble shelves and live response graph.' },
        { strong: 'Stereo & Dynamics:', text: 'Crossfeed, M/S width, balance, polarity, L/R delay, compressor, gate, expander and ceiling limiter.' },
        { strong: 'Loudness:', text: 'ReplayGain &amp; EBU R128 analysis with smooth gain ramping; native DSD/DoP bypass processing.' },
      ],
    },
  },
  pillars: [
    {
      title: 'Native speed, measured footprint',
      body: 'Written in Rust with a Qt 6 / QML shell — no Electron browser engine, no hidden background daemons. Clean Linux builds are held to a &lt; 250 MiB RSS target in automated checks.',
    },
    {
      title: 'Every plugin runs in a real sandbox',
      body: 'External integrations live outside the core in WebAssembly (<code>wasmtime</code>) or OS sandboxes (<code>bubblewrap</code>, Flatpak Portal, macOS Seatbelt, Windows AppContainer) with permissions you approve.',
    },
    {
      title: 'Zero telemetry, real offline firewall',
      body: 'Every online service (lyrics, MusicBrainz, Discogs, scrobbling, Discord) has its own switch. Offline mode cuts all network access at both the Rust HTTP and Qt layers while local playback keeps running.',
    },
  ],
  specs: {
    title: 'Technical specifications',
    rows: [
      {
        label: 'Audio outputs',
        value:
          '<strong>Linux:</strong> Direct ALSA <code>hw:</code> (D-Bus reservation, HW mixer), PipeWire exclusive &amp; native DSD, PulseAudio, JACK · <strong>Windows:</strong> WASAPI (shared/exclusive), out-of-process ASIO · <strong>macOS:</strong> CoreAudio (Hog Mode)',
      },
      {
        label: 'Formats & physical media',
        value:
          '<span class="spec-mono">FLAC · ALAC · WAV · AIFF · MP3 · AAC/MP4 · Vorbis · Opus · AC-3/E-AC-3 · DSD64–512 (DSF, DFF, DoP, PCM) · SACD ISO · Audio CD-DA (Linux) · ICY radio</span>',
      },
      {
        label: 'DSP & analysis',
        value:
          'Parametric EQ (per-channel), 5–32 band Graphic EQ, Crossfeed, Stereo width/delay, Compressor/Gate/Limiter · Import: <span class="spec-mono">AutoEQ / EqualizerAPO / REW</span> · <span class="spec-mono">ReplayGain</span> &amp; <span class="spec-mono">EBU R128</span> · BPM/key AutoMix · Seek waveform',
      },
      {
        label: 'Servers & casting',
        value:
          '<strong>Built-in servers:</strong> Jellyfin, Plex, Navidrome, OpenSubsonic, DLNA MediaServer · <strong>Casting:</strong> DLNA/UPnP &amp; Chromecast',
      },
      {
        label: 'Library, genres & devices',
        value:
          'Local SQLite, hierarchical genre taxonomy graph (lineage, subgenres, aliases, distance &amp; 1,180+ curated genre artworks, read-only over original tags), classical works &amp; compositions, album editions, 3-way Refine queries, batch tag editor, USB/SD/MTP/ADB DAP sync',
      },
      {
        label: 'UI & accessibility',
        value:
          'Rust + Qt 6 / QML · Flexible top/bottom bar &amp; collapsible sidebar · Live lyric romanization &amp; translation · 7 GPU visualizers (<code>QQuickRhiItem</code>) · Mini &amp; Immersive modes · 37 themes (5 WCAG/colorblind + Auto) · 9 languages · Command palette &amp; Vi keys',
      },
      {
        label: 'Security & license',
        value:
          '<code>MIT</code> license · Zero telemetry · Offline firewall · OS Keyring AES-GCM secrets · Isolated <code>chilpa-web-sign-in</code> helper',
      },
    ],
  },
  plugins: {
    title: 'Plugins and SDK',
    intro:
      'Keep the core focused and add only the integrations you want. Every plugin declares its network domains and filesystem scopes upfront.',
    names: {
      nest: 'Chilpa Nest (CD-shelf & player deck)',
      radio: 'Radio',
      podcasts: 'Podcasts',
      dsp: 'DSP and equalizer',
      playlistImport: 'Playlist importer',
      mood: 'Local mood analysis (experimental)',
    },
    sdkTitle: 'Write your own plugin',
    sdkBody:
      'The public SDK documents the WASM and native sandbox contracts, capability declarations and playback engine hooks — from external integrations to full custom UI views like Chilpa Nest.',
    catalog: 'Official plugin catalog →',
    captions: {
      manager: 'Plugin manager — install from ZIP or repos and manage permissions per plugin.',
      nest: 'Chilpa Nest — full CD-shelf browser and hi-fi deck built as a Chilpa plugin.',
    },
  },
  faq: {
    title: 'FAQ',
    storyLink: 'Read the full story (2022–2026) →',
    items: [
      {
        q: 'Is Chilpa really free and open source?',
        a: 'Yes. MIT-licensed, forever. No paid tier, no cloud account, no feature paywalls. A bug report, PR or feedback carries the same weight as {sponsors} or {kofi}.',
      },
      {
        q: 'Do I need a music server?',
        a: 'No. Chilpa is local-first: point it at your folders and play. Jellyfin, Plex, Navidrome, Subsonic and plugins are completely optional.',
      },
      {
        q: 'Does it run on Windows and macOS?',
        a: 'Yes. 64-bit Windows 10/11 (MSI & portable ZIP, WASAPI + ASIO), macOS 14+ (Apple Silicon & Intel DMG, CoreAudio), and Linux (AppImage, Flatpak, .deb, .rpm, AUR, Gentoo).',
      },
      {
        q: 'Is Chilpa built with AI?',
        a: 'Yes — heavily AI-assisted under human architecture, ADRs, automated architectural linters and continuous review on real hardware. {aiLink}',
      },
      {
        q: 'What about a headless daemon and mobile apps?',
        a: 'Both are on the roadmap and will arrive together, so you can control Chilpa across devices using open standards without proprietary *-connect lock-in.',
      },
      {
        q: 'What happened to QBZ?',
        a: 'Chilpa is the independent, multi-source successor built from the lessons and community feedback of {qbz}. {timelineLink}',
      },
    ],
    aiLink: 'Read the full transparency note →',
    timelineLink: 'Read the full timeline →',
  },
  platforms: {
    title: 'Downloads',
    allPackagesLink: 'All packages, release notes & SHA-256 →',
    moreOptions: 'More {platform} download options',
    linuxDrawerTitle: 'Linux packages & repositories',
    directDownloads: 'Direct downloads',
    stores: 'Repositories and stores',
    recommended: 'Recommended',
    download: 'Download',
    downloadArch: 'Download {format} for {arch}',
    flathubNote:
      "The Flatpak comes from Chilpa's own repository. Chilpa will be submitted to Flathub once it is more mature and stable.",
    terminalTitle: 'Install from the terminal (Linux and macOS)',
    quarantineTitle: 'macOS blocks the DMG or Chilpa',
    quarantineNote:
      'Chilpa is not notarized by Apple yet, so macOS can refuse to open it the first time, and some versions refuse the DMG too. Allow it in either of these ways:',
    quarantineTerminal: 'From the terminal',
    quarantine: { dmg: 'The DMG does not open', installer: 'Installed with the script', manual: 'Installed from DMG or ZIP' },
    quarantineSettings: 'From System Settings',
    quarantineSteps: [
      'Open the DMG or Chilpa once and close the warning. Do not move it to the Trash.',
      'Go to System Settings > Privacy & Security and scroll down to Security.',
      'Next to the message about Chilpa, choose Open Anyway and confirm with your password. The button stays for about an hour after the attempt.',
      'If macOS blocks Chilpa after the DMG, repeat the steps for the app.',
    ],
    copy: 'Copy',
    copied: 'Copied',
    unavailable: 'The packages are on the releases page on GitHub.',
    toReleases: 'Releases on GitHub',
    supportCopy:
      'Chilpa is free and MIT forever. If it earns a spot in your listening setup, you can support its development.',
    sponsorsBtn: 'GitHub Sponsors',
    kofiBtn: 'Ko-fi',
    changes: 'Changes between versions',
    from: 'from',
    to: 'to',
    allReleases: 'All releases on GitHub →',
    noNotes: 'This release has no notes.',
  },
  downloads: {
    slug: 'downloads',
    title: 'Download Chilpa',
    metaTitle: 'Download Chilpa for Windows, macOS and Linux',
    metaDescription:
      'Download Chilpa, the open-source music player: MSI installer and portable ZIP for Windows, DMG for macOS (Apple Silicon and Intel), AppImage, .deb, .rpm, Flatpak, AUR and Gentoo for Linux. With SHA-256 checksums and release history.',
    releaseNotes: 'Release notes',
    checksums: 'SHA-256 checksums',
    terminal: 'Install from the terminal (Linux and macOS)',
    category: 'Music player',
  },
  story: {
    slug: 'story',
    title: 'From a CLI script to Chilpa.',
    metaTitle: 'Story & AI Transparency · Chilpa',
    metaDescription:
      'Why Chilpa exists, the four-year timeline from qobuz-dl and QBZ to a clean-room Rust + Qt 6 architecture, and an honest account of AI assistance.',
    deck: 'Why Chilpa exists, how four years of audio experiments led to a clean-room Rust + Qt 6 architecture, and an honest account of how AI is used in the codebase.',
    timelineHeading: 'The four-year path (2022–2026)',
    posterCaption: 'From qobuz-dl to Chilpa (2022–2026) · Click image to inspect full size',
    zoomBtn: 'Zoom',
    rawImage: 'Open raw image ↗',
    textVersionSummary: 'Read text version of the timeline (accessible / screen-reader friendly)',
    timelineItems: [
      {
        year: '2022',
        title: 'The origin — qobuz-dl:',
        body: 'Manual playlist downloads via terminal; 100% traditional hand-coded workflow, zero AI.',
      },
      {
        year: 'Aug 2024',
        title: 'Mini Python API:',
        body: 'Hand-coded CLI audio controller (cli_player.py) to play, skip and pause directly from the terminal.',
      },
      {
        year: '2025',
        title: 'Rust rewrite & direct ALSA:',
        body: 'Rewrote the backend in Rust to learn the language and achieve direct ALSA 24-bit/96kHz hardware playback watching DAC LEDs.',
      },
      {
        year: 'Jan 2026',
        title: 'QBZ (Tauri):',
        body: 'First agent-assisted desktop GUI over the Rust audio backend.',
      },
      {
        year: 'Mar–Jul 2026',
        title: 'The Slint ordeal:',
        body: 'Migrated to Slint, spent 3 weeks on custom drag-and-drop right before native support shipped — frustration and pivot.',
      },
      {
        year: 'Aug 2026',
        title: 'Pivot to Qt 6:',
        body: 'Switched to Qt 6 for native performance, stability and mature desktop tooling.',
      },
      {
        year: 'Sep 2026',
        title: 'Friendly pre-C&D & system design:',
        body: 'QBZ halted; moved from raw code to ADRs, dependency graphs, specs and roadmaps.',
      },
      {
        year: 'Oct 29, 2026',
        title: 'Chilpa v0.1.1:',
        body: 'Clean-room local-first, modular, audiophile rebirth with bit-perfect engine and open plugin SDK.',
      },
    ],
    whyHeading: 'Why build Chilpa?',
    whyParagraphs: [
      'I could start the speech like everyone else: "There was no app like this, so I decided to make my own". The truth is that the music app market is huge right now; new ones show up every week, some with one feature, some with another. Chilpa exists because when {qbz} stopped, my ADHD was left without its hyperfocus, and it is not nice when a person with ADHD has their hyperfocus taken away abruptly.',
      'The second reason, no less important: QBZ did not just show that there is a gap to fill, it gathered an extraordinary amount of real community feedback, hardware traces and bug reports. Ignoring that community know-how felt wrong. Companies pay for the feedback QBZ received kindly from its users, and some simply choose to ignore them. In open source we do things differently.',
      'Chilpa is and will always remain free and MIT open source. Even with sponsors or donations, there will never be a premium tier or gated features. A bug report, a comment, a translation or a PR carries the exact same weight as a donation.',
    ],
    aiHeading: 'Is Chilpa built with AI?',
    yes: 'Yes, it is.',
    aiParagraphs: [
      '{yes} Chilpa is heavily assisted by AI coding agents, while the software design, product decisions, ADRs and architecture are human-led.',
      'When I started {qbz}, it was for myself: first a small CLI client based on Python downloaders, then an API, then a Rust rewrite done by hand as a hobby POC. When LLMs went mainstream I dusted the project off and over nine months it became a reference open-source streaming player — roughly half handwritten core, half AI-assisted evolution.',
      'Chilpa is not a weekend project, and even with QBZ at hand I did not dump old code into a prompt to replicate it. Every crate is constrained by ADRs, automated architectural linters, memory-footprint gates, sans-I/O protocol tests and QML suites, and continuously refactored, reviewed and tested against real DACs.',
      'I review the English and Spanish texts myself, and native contributors have reviewed Traditional Chinese and German. Other translations started AI-assisted and native corrections are welcome. AI-assisted community PRs are welcome too — {contributing} documents how to disclose the models used.',
      'Agents used include Opus, Fable, Astra, Sol, Kimi 3 and Neon. There is no fixed mix; it changes with each release and task week to week.',
    ],
    backHome: '← Back to Chilpa',
  },
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy · Chilpa',
    metaDescription:
      'How Chilpa and chilpa.app handle network requests, optional online services, cookie-free web analytics and offline mode. Zero telemetry in the desktop app.',
    updated: 'Last updated: December 2026',
    deck: 'Chilpa has no telemetry, no user accounts, and no tracking. This page documents every network request made by the desktop app and what is collected on chilpa.app.',
    websiteHeading: '1. The website (chilpa.app and pkgs.chilpa.app)',
    websiteParagraphs: [
      'The website does not use accounts, advertising, or tracking cookies. The only data stored in your browser is your theme and language choice in localStorage (chilpa-theme and chilpa-lang), which never leaves your device.',
      'To understand aggregate page visits without tracking individuals, chilpa.app loads two cookie-free, privacy-focused analytics services: {umami} and {goatcounter}. Both collect aggregate visit metrics (such as page path, referrer, country and basic browser/OS family) without cross-site tracking or personal profiles.',
      'The site and package repositories (chilpa.app and pkgs.chilpa.app) are served through GitHub Pages and Cloudflare. We do not store custom visitor logs or enable extra observability; only the standard, default HTTP request handling of Cloudflare and GitHub applies to deliver files and mitigate abuse.',
    ],
    appHeading: '2. The Chilpa desktop app',
    appParagraphs: [
      'The Chilpa desktop application contains zero telemetry: no analytics, no usage reports, no crash reporting, and no user or installation IDs. Your music library, listening history, playlists, DSP presets and settings stay locally on your machine.',
      'Offline mode blocks all outgoing network access for Chilpa and its plugins at both the Rust HTTP and Qt layers (including redirects). Local playback, DSP and cached artwork or lyrics continue to work.',
    ],
    servicesHeading: "3. Chilpa's optional online services",
    servicesIntro:
      'Optional features use small stateless endpoints operated by Chilpa. Official builds sign requests to api.chilpa.app and lyrics.chilpa.app with a shared build key (no user, account or installation ID). Like any web server behind Cloudflare, these endpoints see the request IP address in transit; we do not log requests, store user profiles, or enable Cloudflare observability.',
    tableHeaders: ['Service', 'Purpose', 'Data sent', 'How to disable'],
    servicesRows: [
      [
        '<code>api.chilpa.app</code>',
        'Artist bios, similar artists, radio covers, Last.fm scrobbling, Discogs lookups, podcast directory signatures, plugin read requests',
        'Artist/track names, Discogs query text, your Last.fm session (only when scrobbling)',
        'Chilpa proxy switch',
      ],
      [
        '<code>lyrics.chilpa.app</code>',
        'Lyrics lookup (only when file/source has none), translation, pronunciation and manual wrong-lyric reports',
        'Track title, artist, album, ISRC, MusicBrainz ID, duration, language; lyric lines for translation/pronunciation',
        'Enable lyrics, Chilpa lyrics API, Translate lyrics, Pronunciation switches',
      ],
      [
        '<code>chilpa.app</code>',
        'Default genre artwork images, verified against a SHA-256 digest shipped with the app',
        'Image file path',
        'Offline mode',
      ],
    ],
    thirdPartyHeading: '4. Third-party services and explicit user actions',
    thirdPartyItems: [
      '<strong>Metadata &amp; artwork:</strong> MusicBrainz, Cover Art Archive, Wikidata/Wikimedia Commons and Discogs (controlled individually in Settings › Integrations).',
      '<strong>Scrobbling:</strong> Nothing is sent unless you connect an account. Supports Last.fm (via <code>api.chilpa.app</code>), ListenBrainz, Libre.fm, GNU FM and Koito.',
      '<strong>Updates &amp; plugin catalogs:</strong> GitHub API for release checks/notes (can be turned off) and <code>raw.githubusercontent.com</code> (or any catalog URL you add) for plugin indexes. Packages are verified against their SHA-256 hash.',
      '<strong>Third-party plugins:</strong> Every plugin runs in a WebAssembly or OS sandbox and can only reach hosts it declares and you approve. Disabling a plugin stops its network access. Review each plugin’s README for the third-party services it connects to.',
      '<strong>Public uploads (manual only):</strong> Pressing <em>Upload (public)</em> in diagnostics posts the log bundle you reviewed to <code>bpa.st</code> (expires after 7 days). Enabling <em>Upload covers to Litterbox</em> uploads cover art temporarily to <code>litterbox.catbox.moe</code> for Discord Rich Presence.',
      '<strong>Optional Beets install:</strong> Pressing <em>Download and install</em> fetches Beets packages from PyPI and verifies their hashes.',
      '<strong>Local network only:</strong> Discord Rich Presence (local IPC, off by default), DLNA/Chromecast casting and your own media servers (Jellyfin, Plex, Navidrome, Subsonic, DLNA) talk only to your local network or the server addresses you configure.',
    ],
    contactHeading: '5. Contact',
    contactBody:
      'Questions or privacy concerns can be raised publicly via {issues} or {discussions}. The complete technical breakdown inside the repository is also maintained in {privacyDoc}.',
    backHome: '← Back to Chilpa',
    seeTerms: 'Read Terms of Service →',
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    metaTitle: 'Terms of Service · Chilpa',
    metaDescription:
      'MIT license terms for the Chilpa desktop app, fair-use rules for chilpa.app hosted endpoints, third-party plugins and hardware safety notice.',
    updated: 'Last updated: December 2026',
    deck: 'Plain-language terms covering the open-source desktop application and the free hosted endpoints operated under chilpa.app.',
    sections: [
      {
        heading: '1. The desktop software (MIT License)',
        paragraphs: [
          'Chilpa is free and open-source software released under the {license}. You may use, copy, modify and distribute the software in accordance with that license.',
          'As stated in the MIT License, the software is provided "AS IS", without warranty of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose and non-infringement. The authors and copyright holders are not liable for any claim, damages or other liability arising from the use of the software.',
        ],
      },
      {
        heading: '2. Free hosted services (chilpa.app)',
        paragraphs: [
          'The website (chilpa.app), package repositories (pkgs.chilpa.app) and optional helper endpoints (api.chilpa.app and lyrics.chilpa.app) are provided free of charge on a best-effort basis, without any uptime guarantee or SLA.',
          'We may rate-limit, restrict or block automated abuse, scraping or excessive traffic to keep these free-tier services usable for everyone, and we may modify or discontinue any hosted endpoint at any time. Chilpa remains usable offline regardless of hosted service availability.',
        ],
      },
      {
        heading: '3. Your content and external services',
        paragraphs: [
          'Chilpa is a neutral local-first music player and library manager. Chilpa does not host, sell, or distribute copyrighted audio.',
          'You are solely responsible for the files you play, the self-hosted servers you connect, and for complying with applicable copyright laws and the terms of service of any external service you choose to access.',
        ],
      },
      {
        heading: '4. Third-party plugins',
        paragraphs: [
          'Official plugins are maintained under the Chilpa catalog; third-party plugins are built and maintained by independent authors. While Chilpa isolates plugins in WebAssembly or OS sandboxes with explicit permission prompts, installing and using third-party plugins is at your own discretion and risk.',
        ],
      },
      {
        heading: '5. Audio hardware and hearing safety',
        paragraphs: [
          'Bit-perfect output modes (such as direct ALSA, PipeWire exclusive, WASAPI exclusive, ASIO or CoreAudio Hog Mode) and DSP processing can bypass software volume mixers and send full-scale (100%) digital output directly to your DAC or amplifier. Always verify your hardware volume levels before starting playback to protect your hearing and equipment.',
        ],
      },
      {
        heading: '6. Trademarks',
        paragraphs: [
          'All third-party product names, logos and brands mentioned on this site or inside Chilpa (including operating systems, media servers, audio devices and external services) are the property of their respective owners and do not imply endorsement or affiliation.',
        ],
      },
      {
        heading: '7. Changes and contact',
        paragraphs: [
          'These terms may be updated as Chilpa evolves; the latest version is always published on this page. Questions can be raised on {issues} or {discussions}.',
        ],
      },
    ],
    backHome: '← Back to Chilpa',
    seePrivacy: 'Read Privacy Policy →',
  },
  footer: {
    source: 'GitHub',
    discussions: 'Discussions',
    reddit: 'Reddit',
    sponsors: 'Sponsors',
    kofi: 'Ko-fi',
    story: 'Story',
    downloads: 'Downloads',
    privacy: 'Privacy',
    terms: 'Terms',
  },
  lightbox: {
    label: 'Screenshot full view',
    close: 'Esc / Close',
  },
  notFound: 'This page does not exist.',
  captures: {
    pending: 'Screenshot pending · {name}',
    'hero-split': {
      name: 'Main window (dark and light)',
      alt: 'Chilpa Home screen split diagonally between dark and light themes, showing recently played albums, playlists, most played tracks and the bottom playback bar',
    },
    'main-window': {
      name: 'Main window',
      alt: "Chilpa's main window: Home with recently added and recently played albums, the sidebar and the player with an album playing",
    },
    'signal-path': {
      name: 'Audio and output signal path',
      alt: 'Audio and output dialog showing the live signal path, active normalization and DSP preset, output format and endpoint readback',
    },
    'output-indicator': {
      name: 'Output indicator',
      alt: "The player's output indicator: a local DSD256 file going natively to a Fosi Audio ZH3 DAC over direct ALSA, marked bit-perfect",
    },
    'hifi-wizard': {
      name: 'HiFi Wizard',
      alt: 'HiFi Wizard at the Review & Apply step, with the PipeWire commands for the detected DAC, which Chilpa never writes on its own',
    },
    'genres-metal': {
      name: 'Genres › Rock › Metal',
      alt: 'Chilpa Genres view for Rock › Metal with curated header artwork, circular subgenre browser and albums in the library',
    },
    'library-refine': {
      name: 'Library with Refine open',
      alt: 'Library with Refine open: a condition on a library field and the albums that meet it',
    },
    compositions: {
      name: 'Compositions',
      alt: 'Compositions view grouping classical works by composer, period, form and recording count with a full-width seek waveform',
    },
    'artist-page': {
      name: 'Artist page',
      alt: 'Artist page with popular tracks, the latest release and the Network panel with labels and similar artists',
    },
    devices: {
      name: 'Device Sync',
      alt: 'Device Sync view showing a connected FiiO M21 over USB with per-source storage breakdown and the album grid on the player',
    },
    'immersive-terrain': {
      name: 'Immersive 3D visualizer',
      alt: 'Full-screen immersive view with a real-time 3D wireframe audio spectrum visualizer and minimal playback controls',
    },
    'layout-lyrics': {
      name: 'Flexible layout and translated lyrics',
      alt: 'Chilpa workspace with collapsed icon sidebar, playback bar moved to the top and a right-hand lyrics sidebar showing Japanese, romanization and Spanish translation',
    },
    immersive: {
      name: 'Immersive view',
      alt: 'Immersive view: the current lyric line beside the cover, over a background taken from it',
    },
    'dsp-eq': {
      name: 'Chilpa DSP Parametric EQ',
      alt: 'Chilpa DSP window showing the Parametric EQ response curve for a Sennheiser HD650 preset and individual filter rows',
    },
    'plugins-manager': {
      name: 'Plugin manager',
      alt: 'Settings › Plugins manager listing installed official and third-party plugins with ZIP installer and repository controls',
    },
    'plugin-chilpa-nest': {
      name: 'Chilpa Nest plugin',
      alt: 'Chilpa Nest plugin rendering a virtual CD-spine shelf with album cover view and a retro hi-fi transport deck',
    },
    'timeline-2022-2026': {
      name: '2022–2026 Timeline infographic',
      alt: 'Infographic: From qobuz-dl to Chilpa — The 4-year journey of a bit-perfect audio player (2022–2026), from hand-coded Python and Rust direct ALSA through QBZ (Tauri, Slint, Qt 6) and ADRs to Chilpa v0.1.1',
    },
    'settings-privacy': {
      name: 'Settings › Integrations',
      alt: 'Settings with offline mode on: the Chilpa proxy and scrobbling are disabled',
    },
  },
}
