// App screenshots. Drop a file in public/captures/ and the next build uses it.
// The build looks for the most specific name first, per language and theme:
//
//   <id>-<lang>-<theme>.<ext>   main-window-es-dark.webp
//   <id>-<theme>.<ext>          library-refine-light.webp
//   <id>-<lang>.<ext>           hifi-wizard-en.webp
//   <id>.<ext>                  immersive.webp
//
// with <ext> one of webp, png, jpg or avif. A capture without a file renders
// as a striped placeholder, and the build lists it as pending.
//
// `shape` sets the placeholder's proportions until the real file exists.
export const captures = {
  'hero-split': { shape: 'wide' },
  'main-window': { shape: 'wide' },
  'signal-path': { shape: 'half' },
  'output-indicator': { shape: 'half' },
  'hifi-wizard': { shape: 'half' },
  'genres-metal': { shape: 'wide' },
  'library-refine': { shape: 'wide' },
  compositions: { shape: 'wide' },
  'artist-page': { shape: 'wide' },
  devices: { shape: 'wide' },
  'immersive-terrain': { shape: 'wide' },
  'layout-lyrics': { shape: 'wide' },
  immersive: { shape: 'half' },
  'dsp-eq': { shape: 'wide' },
  'plugins-manager': { shape: 'half' },
  'plugin-chilpa-nest': { shape: 'half' },
  'timeline-2022-2026': { shape: 'wide' },
  'settings-privacy': { shape: 'strip' },
}

export const captureExtensions = ['webp', 'png', 'jpg', 'avif']

// Narrower copies of each capture, made by scripts/capture-variants.mjs and
// offered through srcset so a phone does not download the 1440px file.
export const variantWidths = [720, 1080]
