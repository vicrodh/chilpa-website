import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { basePath, site } from '../config/site.mjs'
import { platforms as platformConfig } from '../config/downloads.mjs'
import { escape, fill, html, raw } from './html.mjs'
import { icon } from './icons.mjs'
import { formatSize } from './releases.mjs'

export const href = (path = '') => `${basePath}${path}`
export const absolute = (path = '') => `${site.url}/${path}`

// The downloads, story, privacy and terms pages of a language, as paths under the site root.
export const downloadsPath = (t) => `${t.lang}/${t.downloads.slug}/`
export const storyPath = (t) => `${t.lang}/${t.story.slug}/`
export const privacyPath = (t) => `${t.lang}/${t.privacy.slug}/`
export const termsPath = (t) => `${t.lang}/${t.terms.slug}/`

// A file from public/ with a content hash as cache buster, like the CSS and JS.
const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const versions = new Map()
export function asset(path) {
  if (!versions.has(path)) versions.set(path, createHash('sha256').update(readFileSync(publicDir + path)).digest('hex').slice(0, 10))
  return `${href(path)}?v=${versions.get(path)}`
}

// The pages of each language that say the same thing, for hreflang.
export const homeAlternates = () => ({
  ...Object.fromEntries(site.languages.map((code) => [code, absolute(`${code}/`)])),
  'x-default': absolute(),
})

export const downloadsAlternates = (locales) => ({
  ...Object.fromEntries(site.languages.map((code) => [code, absolute(downloadsPath(locales[code]))])),
  'x-default': absolute(downloadsPath(locales.en)),
})

export const storyAlternates = (locales) => ({
  ...Object.fromEntries(site.languages.map((code) => [code, absolute(storyPath(locales[code]))])),
  'x-default': absolute(storyPath(locales.en)),
})

export const privacyAlternates = (locales) => ({
  ...Object.fromEntries(site.languages.map((code) => [code, absolute(privacyPath(locales[code]))])),
  'x-default': absolute(privacyPath(locales.en)),
})

export const termsAlternates = (locales) => ({
  ...Object.fromEntries(site.languages.map((code) => [code, absolute(termsPath(locales[code]))])),
  'x-default': absolute(termsPath(locales.en)),
})

// Structured data as a JSON-LD block. The browser does not run it, so the
// Content-Security-Policy does not list it; "<" is escaped so no text in it
// can close the element.
function jsonLdBlock(data) {
  return html`<script type="application/ld+json">${raw(JSON.stringify(data).replace(/</g, '\\u003c'))}</script>`
}

export function websiteData() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Chilpa', url: absolute(), inLanguage: site.languages }
}

export function softwareData({ t, lang, downloads, captures, locales }) {
  const release = downloads.release
  const shot = captures['hero-split']?.byLanguage[lang] ?? captures['main-window']?.byLanguage[lang]
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Chilpa',
    description: t.meta.description,
    url: absolute(`${lang}/`),
    applicationCategory: 'MultimediaApplication',
    applicationSubCategory: t.downloads.category,
    operatingSystem: 'Linux, Windows 10, Windows 11, macOS 14',
    downloadUrl: absolute(downloadsPath(locales[lang])),
    ...(release ? { softwareVersion: release.tag.replace(/^v/, ''), releaseNotes: release.url } : {}),
    image: absolute('brand/apple-touch-icon.png'),
    ...(shot ? { screenshot: absolute(shot.dark.file) } : {}),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    isAccessibleForFree: true,
    author: { '@type': 'Person', name: 'vicrodh', url: 'https://github.com/vicrodh' },
    sameAs: [site.links.source, site.links.reddit],
  }
}

// The pages are dark by default; this runs before the first paint so a
// stored choice of the light theme applies at once. It also marks the
// visitor's system on <html>, which puts its downloads first without a jump.
export const themeScript =
  "(function(){var d=document.documentElement,t,n=navigator,a=n.userAgent,p;d.classList.replace('no-js','js');try{t=localStorage.getItem('chilpa-theme')}catch(e){}if(t==='light')d.setAttribute('data-theme',t);p=(n.userAgentData&&n.userAgentData.platform||'')+' '+(n.platform||'')+' '+a;if(!/Android|iPhone|iPad|iPod/i.test(a)){if(/Mac/i.test(p)){if(!(n.maxTouchPoints>1))d.setAttribute('data-os','macos')}else if(/Win/i.test(p))d.setAttribute('data-os','windows');else if(/Linux|X11|CrOS/i.test(p))d.setAttribute('data-os','linux')}})();"

// The root page sends the visitor to the stored language, else the browser's.
export const languageScript = `(function(){var l;try{l=localStorage.getItem('chilpa-lang')}catch(e){}if(l!=='es'&&l!=='en'){var n=(navigator.languages&&navigator.languages[0])||navigator.language||'';l=/^es/i.test(n)?'es':'en'}location.replace(${JSON.stringify(basePath)}+l+'/'+location.hash)})();`

function head({
  lang,
  title,
  description,
  canonical,
  alternates = homeAlternates(),
  ogLocale,
  ogAlternates = [],
  ogImageAlt,
  assets,
  csp,
  robots,
  extraScripts = [],
  jsonLd = [],
}) {
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title>${title}</title>
<meta name="description" content="${description}">
${robots ? html`<meta name="robots" content="${robots}">` : ''}
${canonical ? html`<link rel="canonical" href="${canonical}">` : ''}
${Object.entries(alternates).map(([code, url]) => html`<link rel="alternate" hreflang="${code}" href="${url}">`)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Chilpa">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical ?? absolute()}">
<meta property="og:image" content="${absolute('brand/og.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${ogImageAlt ?? 'Chilpa'}">
${ogLocale ? html`<meta property="og:locale" content="${ogLocale}">` : ''}
${ogAlternates.map((locale) => html`<meta property="og:locale:alternate" content="${locale}">`)}
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#0c0c0e">
<link rel="icon" href="${asset('brand/icon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${asset('brand/apple-touch-icon.png')}">
<link rel="preload" href="${href(assets.font)}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${href(assets.css)}">
<script>${raw(themeScript)}</script>
${extraScripts.map((source) => html`<script>${raw(source)}</script>`)}
${lang ? html`<script src="${href(assets.js)}" defer></script>` : ''}
<script defer src="${site.analytics.umami.script}" data-website-id="${site.analytics.umami.websiteId}"></script>
<script data-goatcounter="${site.analytics.goatcounter.endpoint}" async src="${site.analytics.goatcounter.script}"></script>
${jsonLd.map(jsonLdBlock)}
</head>`
}

function lockup() {
  return html`<img class="lockup lockup-light" src="${asset('brand/chilpa-lockup-light.svg')}" alt="" width="139" height="42"><img class="lockup lockup-dark" src="${asset('brand/chilpa-lockup-dark.svg')}" alt="" width="138" height="42">`
}

// `page` names the page and its path in every language, for the language switch.
function header(t, page) {
  const current = (code) => (code === t.lang ? raw(' aria-current="true"') : '')
  const onDownloads = page.id === 'downloads'
  const onStory = page.id === 'story'
  const section = (id) => (page.id === 'home' ? `#${id}` : href(`${t.lang}/#${id}`))
  return html`<header class="site-header">
<div class="wrap header-row">
<a class="brand" href="${href(`${t.lang}/`)}" aria-label="Chilpa">${lockup()}</a>
<nav class="nav" aria-label="${t.nav.label}">
<a href="${section('features')}">${t.nav.features}</a>
<a href="${section('specs')}">${t.nav.specs}</a>
<a href="${section('plugins')}">${t.nav.plugins}</a>
<a href="${page.id === 'home' ? '#downloads' : href(downloadsPath(t))}"${onDownloads ? raw(' aria-current="page"') : ''}>${t.nav.downloads}</a>
<a href="${href(storyPath(t))}"${onStory ? raw(' aria-current="page"') : ''}>${t.nav.story}</a>
</nav>
<div class="header-tools">
<a class="icon-btn" href="${site.links.source}" aria-label="${t.nav.github}" title="${t.nav.github}">${icon('brand-github')}</a>
<a class="icon-btn" href="${site.links.reddit}" aria-label="${t.nav.reddit}" title="${t.nav.reddit}">${icon('brand-reddit')}</a>
<button type="button" class="icon-btn js-only" data-theme-toggle data-label-dark="${t.nav.toDark}" data-label-light="${t.nav.toLight}" aria-label="${t.nav.toLight}" title="${t.nav.toLight}">${icon('moon', 'when-light')}${icon('sun', 'when-dark')}</button>
<div class="lang-switch" role="group" aria-label="${t.nav.language}">
${site.languages.map((code) => html`<a href="${href(page.paths[code])}" hreflang="${code}" lang="${code}" data-lang-switch="${code}"${current(code)}>${code.toUpperCase()}</a>`)}
</div>
</div>
</div>
</header>`
}

const captureSizes = {
  hero: '(max-width: 720px) calc(100vw - 32px), (max-width: 1120px) calc(100vw - 48px), 1072px',
  wide: '(max-width: 720px) calc(100vw - 32px), (max-width: 1120px) calc(100vw - 96px), 1024px',
  half: '(max-width: 860px) calc(100vw - 32px), (max-width: 1120px) calc(50vw - 56px), 504px',
}

// Renders a capture with responsive srcset, lazy loading for non-hero or hidden
// theme images, and optional click-to-zoom lightbox metadata.
function capture(ctx, id, { eager = false, zoom = null } = {}) {
  const { t, lang } = ctx
  const entry = ctx.captures[id]
  const text = t.captures[id]
  const files = entry?.byLanguage[lang]
  if (!files) {
    return html`<div class="ph ph-${entry?.shape ?? 'wide'}">${icon('photo')}<span>${fill(t.captures.pending, { name: text?.name ?? id })}</span></div>`
  }
  const sizes = eager ? captureSizes.hero : (captureSizes[entry.shape] ?? captureSizes.wide)
  const zoomAttr = (file) =>
    zoom ? html` data-zoom="${zoom}" data-zoom-src="${asset(file.file)}"` : ''
  const image = (file, className, first) => {
    const loading = eager && first ? raw(' fetchpriority="high"') : raw(' loading="lazy"')
    const srcset = file.variants?.length
      ? html` srcset="${[...file.variants, file].map((variant) => `${asset(variant.file)} ${variant.width}w`).join(', ')}" sizes="${sizes}"`
      : ''
    const classes = ['capture', className].filter(Boolean).join(' ')
    return html`<img class="${classes}" src="${asset(file.file)}"${srcset} width="${file.width}" height="${file.height}" alt="${text.alt}" decoding="async"${loading}${zoomAttr(file)}>`
  }
  if (files.light.file === files.dark.file) return image(files.light, '', true)
  return html`${image(files.light, 'theme-light', false)}${image(files.dark, 'theme-dark', true)}`
}

// A command row with label, code block and copy button.
function commandRow({ t }, { label = null, command, single = false }) {
  return html`<div class="cmd-row${single ? ' cmd-single' : ''}">${label ? html`<span class="cmd-tag">${label}</span>` : ''}<pre class="cmd-code"><code>${command}</code></pre><button type="button" class="copy-btn js-only" data-copy="${command}" data-label-copied="${t.platforms.copied}" aria-label="${t.platforms.copy}" title="${t.platforms.copy}"><span class="when-idle">${t.platforms.copy}</span><span class="when-copied">${t.platforms.copied}</span></button></div>`
}

function heroActions(ctx) {
  const { t, downloads } = ctx
  const entries = downloads.platforms.length
    ? downloads.platforms
    : platformConfig.map((platform) => ({
        id: platform.id,
        icon: platform.icon,
        label: platform.labelArm64Only ?? platform.label,
        hero: { byArch: {}, url: site.links.latestRelease },
      }))
  return entries.map((platform, index) => {
    const archLinks = Object.entries(platform.hero.byArch).map(([arch, url]) => raw(` data-href-${arch}="${escape(url)}"`))
    return html`<a class="btn${index === 0 ? ' btn-primary' : ''}" href="${platform.hero.url}" data-platform="${platform.id}"${archLinks}>${icon('download', 'when-primary')}<span class="when-primary">${fill(t.hero.downloadFor, { platform: platform.label })}</span><span class="when-secondary">${platform.label}</span></a>`
  })
}

function hero(ctx) {
  const { t, downloads } = ctx
  const release = downloads.release
  return html`<section class="hero" aria-labelledby="hero-title">
<div class="wrap">
<h1 id="hero-title">${t.hero.title}<br>${t.hero.titleLine2}</h1>
<p class="hero-lead">${t.hero.lead}</p>
<div class="hero-actions" data-hero>
${heroActions(ctx)}
</div>
<div class="hero-sublinks">
${release ? html`<a href="${release.url}" class="meta-mono">${release.tag}</a><span>·</span>` : ''}<a href="#terminal-install">${t.hero.terminalAndMac}</a><span>·</span><a href="${href(downloadsPath(t))}">${t.hero.allDownloads}</a><span>·</span><a href="${href(storyPath(t))}">${t.hero.story}</a>
</div>
<div class="hero-frame hero-capture">
${capture(ctx, 'hero-split', { eager: true, zoom: t.captures['hero-split'].name })}
</div>
</div>
</section>`
}

function bulletList(items) {
  return html`<ul class="bullets">${items.map((item) => html`<li><strong>${item.strong}</strong> ${raw(item.text)}</li>`)}</ul>`
}

function featureShowcase(ctx) {
  const { t } = ctx
  const f = t.features
  return html`<section class="band" id="features" aria-labelledby="features-title">
<div class="wrap">
<div class="band-head">
<h2 id="features-title">${f.title}</h2>
</div>
<div class="tabs" role="tablist" aria-label="${f.title}" data-tabs>
${f.tabs.map((tab, index) => html`<button type="button" class="tab-btn" role="tab" id="tab-${tab.id}" aria-controls="panel-${tab.id}" aria-selected="${index === 0 ? 'true' : 'false'}" data-tab="${tab.id}">${tab.label}</button>`)}
</div>

<!-- Tab 1: Bit-perfect & HiFi Wizard -->
<div class="showcase-panel" id="panel-bit-perfect" role="tabpanel" aria-labelledby="tab-bit-perfect" data-panel="bit-perfect">
<div class="showcase-copy">
<div><h3>${f.bitPerfect.title}</h3><p>${f.bitPerfect.body}</p></div>
${bulletList(f.bitPerfect.bullets)}
</div>
<div class="shot-pair">
<figure class="shot-frame">
${capture(ctx, 'signal-path', { zoom: f.bitPerfect.captions.signalPath })}
<figcaption class="shot-caption">${f.bitPerfect.captions.signalPath}</figcaption>
</figure>
<figure class="shot-frame">
${capture(ctx, 'hifi-wizard', { zoom: f.bitPerfect.captions.hifiWizard })}
<figcaption class="shot-caption">${f.bitPerfect.captions.hifiWizard}</figcaption>
</figure>
</div>
</div>

<!-- Tab 2: Genres & Taxonomy -->
<div class="showcase-panel" id="panel-genres" role="tabpanel" aria-labelledby="tab-genres" data-panel="genres" hidden>
<div class="showcase-copy">
<div><h3>${f.genres.title}</h3><p>${f.genres.body}</p></div>
${bulletList(f.genres.bullets)}
</div>
<div class="shot-frame">
${capture(ctx, 'genres-metal', { zoom: t.captures['genres-metal'].name })}
</div>
</div>

<!-- Tab 3: Library & Refine + Compositions -->
<div class="showcase-panel" id="panel-refine" role="tabpanel" aria-labelledby="tab-refine" data-panel="refine" hidden>
<div class="showcase-copy">
<div><h3>${f.refine.title}</h3><p>${f.refine.body}</p></div>
${bulletList(f.refine.bullets)}
</div>
<div class="shot-stack">
<figure class="shot-frame">
${capture(ctx, 'library-refine', { zoom: f.refine.captions.refine })}
<figcaption class="shot-caption">${f.refine.captions.refine}</figcaption>
</figure>
<figure class="shot-frame">
${capture(ctx, 'compositions', { zoom: f.refine.captions.compositions })}
<figcaption class="shot-caption">${f.refine.captions.compositions}</figcaption>
</figure>
</div>
</div>

<!-- Tab 4: Artists & Servers -->
<div class="showcase-panel" id="panel-servers" role="tabpanel" aria-labelledby="tab-servers" data-panel="servers" hidden>
<div class="showcase-copy">
<div><h3>${f.servers.title}</h3><p>${f.servers.body}</p></div>
${bulletList(f.servers.bullets)}
</div>
<div class="shot-frame">
${capture(ctx, 'artist-page', { zoom: t.captures['artist-page'].name })}
</div>
</div>

<!-- Tab 5: Device Sync -->
<div class="showcase-panel" id="panel-devices" role="tabpanel" aria-labelledby="tab-devices" data-panel="devices" hidden>
<div class="showcase-copy">
<div><h3>${f.devices.title}</h3><p>${f.devices.body}</p></div>
${bulletList(f.devices.bullets)}
</div>
<div class="shot-frame">
${capture(ctx, 'devices', { zoom: t.captures.devices.name })}
</div>
</div>

<!-- Tab 6: Immersive & Lyrics -->
<div class="showcase-panel" id="panel-immersive" role="tabpanel" aria-labelledby="tab-immersive" data-panel="immersive" hidden>
<div class="showcase-copy">
<div><h3>${f.immersive.title}</h3><p>${f.immersive.body}</p></div>
${bulletList(f.immersive.bullets)}
</div>
<div class="shot-stack">
<figure class="shot-frame">
${capture(ctx, 'immersive-terrain', { zoom: f.immersive.captions.immersive })}
<figcaption class="shot-caption">${f.immersive.captions.immersive}</figcaption>
</figure>
<figure class="shot-frame">
${capture(ctx, 'layout-lyrics', { zoom: f.immersive.captions.layout })}
<figcaption class="shot-caption">${f.immersive.captions.layout}</figcaption>
</figure>
</div>
</div>

<!-- Tab 7: DSP & Equalizer -->
<div class="showcase-panel" id="panel-dsp" role="tabpanel" aria-labelledby="tab-dsp" data-panel="dsp" hidden>
<div class="showcase-copy">
<div><h3>${f.dsp.title}</h3><p>${f.dsp.body}</p></div>
${bulletList(f.dsp.bullets)}
</div>
<div class="shot-frame">
${capture(ctx, 'dsp-eq', { zoom: t.captures['dsp-eq'].name })}
</div>
</div>
</div>
</section>`
}

function pillarsBand({ t }) {
  return html`<section class="band" id="privacy" aria-label="${t.pillars[0].title}">
<div class="wrap">
<div class="pillars">
${t.pillars.map((pillar) => html`<div class="pillar"><h3>${pillar.title}</h3><p>${raw(pillar.body)}</p></div>`)}
</div>
</div>
</section>`
}

function specsBand({ t }) {
  return html`<section class="band" id="specs" aria-labelledby="specs-title">
<div class="wrap">
<div class="band-head"><h2 id="specs-title">${t.specs.title}</h2></div>
<table class="spec-table">
<tbody>
${t.specs.rows.map((row) => html`<tr><th>${row.label}</th><td>${raw(row.value)}</td></tr>`)}
</tbody>
</table>
</div>
</section>`
}

function pluginsBand(ctx) {
  const { t } = ctx
  return html`<section class="band" id="plugins" aria-labelledby="plugins-title">
<div class="wrap">
<div class="band-head">
<div>
<h2 id="plugins-title">${t.plugins.title}</h2>
<p class="band-intro">${t.plugins.intro}</p>
</div>
</div>
<div class="plugins-grid">
<ul class="plugin-list">
${site.plugins.map((plugin) => html`<li><span class="plugin-label">${icon(plugin.icon)}<span>${t.plugins.names[plugin.id]}</span></span><a href="https://github.com/vicrodh/${plugin.repo}"><span class="repo">${plugin.repo} →</span></a></li>`)}
</ul>
<div class="sdk-card">
<h3>${t.plugins.sdkTitle}</h3>
<p>${t.plugins.sdkBody}</p>
<div class="sdk-actions">
<a class="btn btn-sm" href="${site.links.sdk}">${icon('code')}<span>chilpa-plugins-sdk</span></a>
<a class="text-link" href="${site.links.catalog}">${t.plugins.catalog}</a>
</div>
</div>
</div>
<div class="shot-pair shot-pair-wide">
<figure class="shot-frame">
${capture(ctx, 'plugins-manager', { zoom: t.plugins.captions.manager })}
<figcaption class="shot-caption">${t.plugins.captions.manager}</figcaption>
</figure>
<figure class="shot-frame">
${capture(ctx, 'plugin-chilpa-nest', { zoom: t.plugins.captions.nest })}
<figcaption class="shot-caption">${t.plugins.captions.nest}</figcaption>
</figure>
</div>
</div>
</section>`
}

function faqBand({ t }) {
  const slots = {
    sponsors: html`<a class="text-link" href="${site.links.sponsors}">${t.platforms.sponsorsBtn}</a>`,
    kofi: html`<a class="text-link" href="${site.links.kofi}">${t.platforms.kofiBtn}</a>`,
    qbz: html`<a class="text-link" href="${site.links.qbz}">QBZ</a>`,
    aiLink: html`<a class="text-link" href="${href(`${storyPath(t)}#ai`)}">${t.faq.aiLink}</a>`,
    timelineLink: html`<a class="text-link" href="${href(storyPath(t))}">${t.faq.timelineLink}</a>`,
  }
  return html`<section class="band" id="faq" aria-labelledby="faq-title">
<div class="wrap">
<div class="band-head">
<h2 id="faq-title">${t.faq.title}</h2>
<a class="text-link" href="${href(storyPath(t))}">${t.faq.storyLink}</a>
</div>
<div class="faq-grid">
${t.faq.items.map((item) => html`<div class="faq-item"><h3>${item.q}</h3><p>${fill(item.a, slots)}</p></div>`)}
</div>
</div>
</section>`
}

// The architecture and size a download button shows.
const assetMeta = (file, lang) => [file.arch, formatSize(file.size, lang)].filter(Boolean).join(' · ')

function splitCard(ctx, platform, index) {
  const { t, lang } = ctx
  const main = platform.formats.find((format) => format.isDefault) ?? platform.formats[0]
  const file = main.assets.find((item) => item.arch === platform.hero.defaultArch) ?? main.assets[0]
  const isLinux = platform.id === 'linux'
  const isPrimary = index === 0
  const flyoutItems = platform.formats.flatMap((format) =>
    format.assets.map((item) => ({
      url: item.url,
      title: `${format.label}`,
      sub: format.description[lang],
      meta: assetMeta(item, lang),
      aria: fill(t.platforms.downloadArch, { format: format.label, arch: item.arch ?? '' }),
    })),
  )

  return html`<div class="platform-card dl-card" id="download-${platform.id}" data-dl-card="${platform.id}">
<h3>${icon(platform.icon)}<span>${platform.label}</span></h3>
${platform.requirement ? html`<p>${platform.requirement[lang]}</p>` : ''}
<div class="split-wrap">
<a class="btn btn-sm split-main${isPrimary ? ' btn-primary' : ''}" href="${file.url}" aria-label="${fill(t.platforms.downloadArch, { format: main.label, arch: file.arch ?? '' })}">${icon('download')}<span>${main.label}</span>${file.arch ? html`<span class="meta-mono">${file.arch}</span>` : ''}</a>
${isLinux
  ? html`<button type="button" class="split-caret js-only${isPrimary ? ' is-primary' : ''}" data-linux-drawer-btn aria-expanded="false" aria-controls="linux-drawer" aria-label="${fill(t.platforms.moreOptions, { platform: platform.label })}" title="${t.platforms.linuxDrawerTitle}">${icon('chevron-down')}</button>`
  : html`<button type="button" class="split-caret js-only" data-flyout="flyout-${platform.id}" aria-expanded="false" aria-controls="flyout-${platform.id}" aria-label="${fill(t.platforms.moreOptions, { platform: platform.label })}">${icon('chevron-down')}</button>
<div class="dl-flyout" id="flyout-${platform.id}" hidden>
${flyoutItems.map((item) => html`<a class="flyout-item" href="${item.url}" aria-label="${item.aria}"><span><strong>${item.title}</strong><span class="f-sub">${item.sub}</span></span><span class="f-arch">${item.meta}</span></a>`)}
${platform.notice ? html`<p class="flyout-note">${platform.notice[lang]}</p>` : ''}
</div>`}
</div>
</div>`
}

function linuxDrawer(ctx, linux) {
  const { t, lang } = ctx
  if (!linux) return ''
  return html`<div class="linux-drawer" id="linux-drawer" hidden>
<div class="linux-drawer-head">
<strong>${t.platforms.linuxDrawerTitle}</strong>
${linux.requirement ? html`<span>${linux.requirement[lang]}</span>` : ''}
</div>
<div class="linux-grid">
<div class="linux-col">
<p class="linux-col-title">${t.platforms.directDownloads}</p>
<ul class="pkg-list">
${linux.formats.map((format) => html`<li class="pkg-row"><div><span class="pkg-name">${format.label}</span><span class="pkg-desc">${format.description[lang]}</span></div><span class="pkg-btns">${format.assets.map((item) => html`<a class="pkg-btn" href="${item.url}" aria-label="${fill(t.platforms.downloadArch, { format: format.label, arch: item.arch ?? '' })}">${item.arch ?? t.platforms.download}</a>`)}</span></li>`)}
</ul>
</div>
${linux.stores.length ? html`<div class="linux-col">
<p class="linux-col-title">${t.platforms.stores}</p>
<div class="cmd-stack">
${linux.stores.map((store) => commandRow(ctx, { label: store.label, command: store.command }))}
</div>
${linux.stores.some((store) => store.id === 'flatpak') ? html`<p class="terminal-note">${t.platforms.flathubNote}</p>` : ''}
</div>` : ''}
</div>
</div>`
}

function terminalAndQuarantineBox(ctx) {
  const { t } = ctx
  const macPlatform = platformConfig.find((platform) => platform.id === 'macos')
  const quarantine = macPlatform?.quarantine ?? []
  return html`<div class="terminal-box" id="terminal-install">
<div class="terminal-group">
<p class="terminal-label">${t.platforms.terminalTitle}</p>
${commandRow(ctx, { command: site.installCommand, single: true })}
</div>
${quarantine.length ? html`<div class="terminal-group">
<p class="terminal-label">${t.platforms.quarantineTitle}</p>
<p class="terminal-note">${t.platforms.quarantineNote}</p>
<div class="cmd-stack">
${quarantine.map((entry) => commandRow(ctx, { label: t.platforms.quarantine[entry.id], command: entry.command }))}
</div>
</div>` : ''}
</div>`
}

function supportStrip({ t }) {
  return html`<div class="support-strip">
<p>${t.platforms.supportCopy}</p>
<div class="support-actions">
<a class="btn btn-sm btn-support" href="${site.links.sponsors}" target="_blank" rel="noopener">${icon('heart')}<span>${t.platforms.sponsorsBtn}</span></a>
<a class="btn btn-sm btn-support" href="${site.links.kofi}" target="_blank" rel="noopener">${icon('coffee')}<span>${t.platforms.kofiBtn}</span></a>
</div>
</div>`
}

function noDownloads(t) {
  return html`<div class="downloads-empty"><p>${t.platforms.unavailable}</p><a class="btn btn-sm" href="${site.links.latestRelease}">${icon('download')}<span>${t.platforms.toReleases}</span></a></div>`
}

function downloadsBand(ctx) {
  const { t, downloads } = ctx
  const linux = downloads.platforms.find((platform) => platform.id === 'linux')
  return html`<section class="band" id="downloads" aria-labelledby="downloads-band-title">
<div class="wrap">
<div class="band-head">
<h2 id="downloads-band-title">${t.platforms.title}</h2>
<a class="text-link" href="${href(downloadsPath(t))}">${t.platforms.allPackagesLink}</a>
</div>
${downloads.platforms.length
  ? html`<div class="dl-cards">${downloads.platforms.map((platform, index) => splitCard(ctx, platform, index))}</div>
${linuxDrawer(ctx, linux)}`
  : noDownloads(t)}
${terminalAndQuarantineBox(ctx)}
${supportStrip(ctx)}
</div>
</section>`
}

function footer(t) {
  return html`<footer class="site-footer">
<div class="wrap footer-row">
<span>Chilpa · MIT</span>
<div class="footer-links">
<a href="${site.links.source}">${t.footer.source}</a>
<a href="${site.links.discussions}">${t.footer.discussions}</a>
<a href="${site.links.reddit}">${t.footer.reddit}</a>
<a href="${site.links.sponsors}" target="_blank" rel="noopener">${t.footer.sponsors}</a>
<a href="${site.links.kofi}" target="_blank" rel="noopener">${t.footer.kofi}</a>
<a href="${href(storyPath(t))}">${t.footer.story}</a>
<a href="${href(downloadsPath(t))}">${t.footer.downloads}</a>
<a href="${href(privacyPath(t))}">${t.footer.privacy}</a>
<a href="${href(termsPath(t))}">${t.footer.terms}</a>
</div>
</div>
</footer>`
}

function lightboxDialog(t) {
  return html`<dialog class="lightbox" id="shot-lightbox" aria-label="${t.lightbox.label}">
<div class="lightbox-bar">
<span id="shot-lightbox-cap"></span>
<button type="button" class="lightbox-close" id="shot-lightbox-close">${t.lightbox.close}</button>
</div>
<img id="shot-lightbox-img" class="lightbox-img" src="" alt="">
</dialog>`
}

const indexable = 'max-image-preview:large'

export function homePage(ctx) {
  const { t, assets, csp, locales } = ctx
  const others = site.languages.filter((code) => code !== t.lang).map((code) => locales[code].ogLocale)
  return `<!doctype html>
<html lang="${t.lang}" class="no-js" data-theme="dark">
${head({
  lang: t.lang,
  title: t.meta.title,
  description: t.meta.description,
  canonical: absolute(`${t.lang}/`),
  ogLocale: t.ogLocale,
  ogAlternates: others,
  ogImageAlt: t.meta.ogImageAlt,
  assets,
  csp,
  robots: indexable,
  jsonLd: [websiteData(), softwareData(ctx)],
})}
<body>
${header(t, { id: 'home', paths: Object.fromEntries(site.languages.map((code) => [code, `${code}/`])) })}
<main>
${hero(ctx)}
${featureShowcase(ctx)}
${pillarsBand(ctx)}
${specsBand(ctx)}
${pluginsBand(ctx)}
${faqBand(ctx)}
${downloadsBand(ctx)}
</main>
${footer(t)}
${lightboxDialog(t)}
</body>
</html>
`
}

// Full Downloads page: every system's packages, stores, terminal installer,
// quarantine commands, SHA-256 and version-to-version changelog.
function storeList(ctx, platform) {
  const { t } = ctx
  if (platform.stores.length === 0) return ''
  return html`<p class="stores-title">${t.platforms.stores}</p>
<div class="cmd-stack">
${platform.stores.map((store) => commandRow(ctx, { label: store.label, command: store.command }))}
</div>${platform.stores.some((store) => store.id === 'flatpak') ? html`
<p class="terminal-note">${t.platforms.flathubNote}</p>` : ''}`
}

function platformBlock(ctx, platform) {
  const { t, lang } = ctx
  return html`<div class="platform" id="download-${platform.id}">
<div class="platform-head">${icon(platform.icon)}<h2>${platform.label}</h2>${platform.requirement ? html`<span class="meta">${platform.requirement[lang]}</span>` : ''}</div>
<ul class="packages">
${platform.formats.map((format) => html`<li class="package">
<span class="package-name">${format.label}</span>
<span class="package-description">${format.description[lang]}</span>
${format.recommended ? html`<span class="badge-rec">${t.platforms.recommended}</span>` : ''}
<span class="package-links">${format.assets.map((item) => html`<a class="btn btn-sm" href="${item.url}" aria-label="${fill(t.platforms.downloadArch, { format: format.label, arch: item.arch ?? '' })}">${icon('download')}<span>${t.platforms.download}</span>${assetMeta(item, lang) ? html`<span class="meta-mono">${assetMeta(item, lang)}</span>` : ''}</a>`)}</span>
</li>`)}
</ul>
${storeList(ctx, platform)}
${platform.notice ? html`<p class="notice">${platform.notice[lang]}</p>` : ''}
</div>`
}

function changes(ctx) {
  const { t, releases } = ctx
  const options = (selected) =>
    releases.map((release, index) => html`<option value="${index}"${index === selected ? raw(' selected') : ''}>${release.tag}</option>`)
  const select = (role, selected) =>
    html`<span class="select"><select data-changes-${role}>${options(selected)}</select>${icon('chevron-down')}</span>`
  return html`<div class="changes" data-changes>
<div class="changes-head">
<h2>${t.platforms.changes}</h2>
${releases.length > 1 ? html`<div class="changes-controls"><label class="js-only">${t.platforms.from} ${select('from', 1)}</label><label class="js-only">${t.platforms.to} ${select('to', 0)}</label></div>` : ''}
</div>
<div class="changes-body">
${releases.map((release, index) => html`<article class="release" data-index="${index}"${index === 0 ? '' : raw(' hidden')}>
<div class="release-head"><a href="${release.url}"><strong>${release.tag}</strong></a><time datetime="${release.date}">${release.date}</time></div>
${release.notes ? html`<div class="notes" lang="${site.releaseNotesLanguage}">${raw(release.notes)}</div>` : html`<p class="muted">${t.platforms.noNotes}</p>`}
</article>`)}
<p class="changes-footer"><a class="text-link" href="${site.links.releases}">${t.platforms.allReleases}</a></p>
</div>
</div>`
}

export function downloadsPage(ctx) {
  const { t, lang, assets, csp, locales, downloads } = ctx
  const release = downloads.release
  const others = site.languages.filter((code) => code !== lang).map((code) => locales[code].ogLocale)
  const meta = release
    ? html`<p class="downloads-meta"><a class="meta-mono" href="${release.url}">${release.tag}</a> · <time datetime="${release.date}">${release.date}</time> · <a class="text-link" href="${release.url}">${t.downloads.releaseNotes}</a>${release.checksums ? html` · <a class="text-link" href="${release.checksums}">${t.downloads.checksums}</a>` : ''}</p>`
    : ''
  const body = downloads.platforms.length
    ? html`<div class="downloads">${downloads.platforms.map((platform) => platformBlock(ctx, platform))}</div>`
    : noDownloads(t)
  return `<!doctype html>
<html lang="${lang}" class="no-js" data-theme="dark">
${head({
  lang,
  title: t.downloads.metaTitle,
  description: t.downloads.metaDescription,
  canonical: absolute(downloadsPath(t)),
  alternates: downloadsAlternates(locales),
  ogLocale: t.ogLocale,
  ogAlternates: others,
  ogImageAlt: t.meta.ogImageAlt,
  assets,
  csp,
  robots: indexable,
  jsonLd: [softwareData(ctx)],
})}
<body>
${header(t, { id: 'downloads', paths: Object.fromEntries(site.languages.map((code) => [code, downloadsPath(locales[code])])) })}
<main class="wrap">
<section class="downloads-page" aria-labelledby="downloads-title">
<h1 id="downloads-title">${t.downloads.title}</h1>
${meta}
${body}
${terminalAndQuarantineBox(ctx)}
${changes(ctx)}
${supportStrip(ctx)}
</section>
</main>
${footer(t)}
</body>
</html>
`
}

// Story & AI Transparency page: 2022–2026 timeline poster + accessible text,
// origin story and honest AI disclosure.
export function storyPage(ctx) {
  const { t, lang, assets, csp, locales, captures } = ctx
  const others = site.languages.filter((code) => code !== lang).map((code) => locales[code].ogLocale)
  const posterEntry = captures['timeline-2022-2026']?.byLanguage[lang]
  const rawPosterHref = posterEntry ? asset(posterEntry.dark.file) : ''
  const slots = {
    qbz: html`<a class="text-link" href="${site.links.qbz}">QBZ</a>`,
    contributing: html`<a class="text-link" href="${site.links.contributing}">CONTRIBUTING.md</a>`,
    yes: html`<strong>${t.story.yes}</strong>`,
  }
  return `<!doctype html>
<html lang="${lang}" class="no-js" data-theme="dark">
${head({
  lang,
  title: t.story.metaTitle,
  description: t.story.metaDescription,
  canonical: absolute(storyPath(t)),
  alternates: storyAlternates(locales),
  ogLocale: t.ogLocale,
  ogAlternates: others,
  ogImageAlt: t.meta.ogImageAlt,
  assets,
  csp,
  robots: indexable,
  jsonLd: [websiteData()],
})}
<body>
${header(t, { id: 'story', paths: Object.fromEntries(site.languages.map((code) => [code, storyPath(locales[code])])) })}
<main class="wrap">
<article class="prose">
<h1>${t.story.title}</h1>
<p class="deck">${t.story.deck}</p>

<h2>${t.story.timelineHeading}</h2>
<figure class="poster-figure">
<div class="poster-stage">
${capture(ctx, 'timeline-2022-2026', { eager: true, zoom: t.story.timelineHeading })}
</div>
<figcaption class="poster-caption">
<span>${t.story.posterCaption}</span>
<span class="poster-actions">
${rawPosterHref ? html`<button type="button" class="poster-link js-only" data-zoom-trigger="${rawPosterHref}" data-zoom-cap="${t.story.timelineHeading}">${t.story.zoomBtn}</button><a class="poster-link" href="${rawPosterHref}" target="_blank" rel="noopener">${t.story.rawImage}</a>` : ''}
</span>
</figcaption>
</figure>

<details class="timeline-details">
<summary>${t.story.textVersionSummary}</summary>
<ul class="timeline">
${html`${t.story.timelineItems.map((item) => html`<li><span class="yr">${item.year}</span><span class="desc"><strong>${item.title}</strong> ${item.body}</span></li>`)}`}
</ul>
</details>

<h2>${t.story.whyHeading}</h2>
${html`${t.story.whyParagraphs.map((paragraph) => html`<p>${fill(paragraph, slots)}</p>`)}`}

<h2 id="ai">${t.story.aiHeading}</h2>
${html`${t.story.aiParagraphs.map((paragraph) => html`<p>${fill(paragraph, slots)}</p>`)}`}

<div class="prose-actions">
<a class="btn btn-sm" href="${href(`${t.lang}/`)}">${t.story.backHome}</a>
<a class="btn btn-sm btn-support" href="${site.links.sponsors}" target="_blank" rel="noopener">${icon('heart')}<span>${t.platforms.sponsorsBtn}</span></a>
<a class="btn btn-sm btn-support" href="${site.links.kofi}" target="_blank" rel="noopener">${icon('coffee')}<span>${t.platforms.kofiBtn}</span></a>
</div>
</article>
</main>
${footer(t)}
${lightboxDialog(t)}
</body>
</html>
`
}

// Privacy Policy page: website analytics/hosting + desktop app network breakdown.
export function privacyPage(ctx) {
  const { t, lang, assets, csp, locales } = ctx
  const others = site.languages.filter((code) => code !== lang).map((code) => locales[code].ogLocale)
  const p = t.privacy
  const slots = {
    umami: html`<a class="text-link" href="https://umami.is" target="_blank" rel="noopener">Umami Cloud</a>`,
    goatcounter: html`<a class="text-link" href="https://www.goatcounter.com" target="_blank" rel="noopener">GoatCounter</a>`,
    issues: html`<a class="text-link" href="${site.links.issues}">GitHub Issues</a>`,
    discussions: html`<a class="text-link" href="${site.links.discussions}">GitHub Discussions</a>`,
    privacyDoc: html`<a class="text-link" href="${site.links.privacyDoc}"><code>docs/privacy.md</code></a>`,
  }
  return `<!doctype html>
<html lang="${lang}" class="no-js" data-theme="dark">
${head({
  lang,
  title: p.metaTitle,
  description: p.metaDescription,
  canonical: absolute(privacyPath(t)),
  alternates: privacyAlternates(locales),
  ogLocale: t.ogLocale,
  ogAlternates: others,
  ogImageAlt: t.meta.ogImageAlt,
  assets,
  csp,
  robots: indexable,
  jsonLd: [websiteData()],
})}
<body>
${header(t, { id: 'privacy', paths: Object.fromEntries(site.languages.map((code) => [code, privacyPath(locales[code])])) })}
<main class="wrap">
<article class="prose prose-wide">
<h1>${p.title}</h1>
<p class="prose-meta">${p.updated}</p>
<p class="deck">${p.deck}</p>

<h2>${p.websiteHeading}</h2>
${html`${p.websiteParagraphs.map((paragraph) => html`<p>${fill(paragraph, slots)}</p>`)}`}

<h2>${p.appHeading}</h2>
${html`${p.appParagraphs.map((paragraph) => html`<p>${fill(paragraph, slots)}</p>`)}`}

<h2>${p.servicesHeading}</h2>
<p>${p.servicesIntro}</p>
<div class="prose-table-wrap">
<table class="prose-table">
<thead>
<tr>${html`${p.tableHeaders.map((heading) => html`<th>${heading}</th>`)}`}</tr>
</thead>
<tbody>
${html`${p.servicesRows.map((row) => html`<tr>${row.map((cell) => html`<td>${raw(cell)}</td>`)}</tr>`)}`}
</tbody>
</table>
</div>

<h2>${p.thirdPartyHeading}</h2>
<ul class="prose-list">
${html`${p.thirdPartyItems.map((item) => html`<li>${raw(item)}</li>`)}`}
</ul>

<h2>${p.contactHeading}</h2>
<p>${fill(p.contactBody, slots)}</p>

<div class="prose-actions">
<a class="btn btn-sm" href="${href(`${t.lang}/`)}">${p.backHome}</a>
<a class="text-link" href="${href(termsPath(t))}">${p.seeTerms}</a>
</div>
</article>
</main>
${footer(t)}
</body>
</html>
`
}

// Terms of Service page: MIT software license + hosted endpoints fair-use & safety.
export function termsPage(ctx) {
  const { t, lang, assets, csp, locales } = ctx
  const others = site.languages.filter((code) => code !== lang).map((code) => locales[code].ogLocale)
  const tm = t.terms
  const slots = {
    license: html`<a class="text-link" href="${site.links.license}">MIT License</a>`,
    issues: html`<a class="text-link" href="${site.links.issues}">GitHub Issues</a>`,
    discussions: html`<a class="text-link" href="${site.links.discussions}">GitHub Discussions</a>`,
  }
  return `<!doctype html>
<html lang="${lang}" class="no-js" data-theme="dark">
${head({
  lang,
  title: tm.metaTitle,
  description: tm.metaDescription,
  canonical: absolute(termsPath(t)),
  alternates: termsAlternates(locales),
  ogLocale: t.ogLocale,
  ogAlternates: others,
  ogImageAlt: t.meta.ogImageAlt,
  assets,
  csp,
  robots: indexable,
  jsonLd: [websiteData()],
})}
<body>
${header(t, { id: 'terms', paths: Object.fromEntries(site.languages.map((code) => [code, termsPath(locales[code])])) })}
<main class="wrap">
<article class="prose">
<h1>${tm.title}</h1>
<p class="prose-meta">${tm.updated}</p>
<p class="deck">${tm.deck}</p>

${html`${tm.sections.map((section) => html`<h2>${section.heading}</h2>${section.paragraphs.map((paragraph) => html`<p>${fill(paragraph, slots)}</p>`)}`)}`}

<div class="prose-actions">
<a class="btn btn-sm" href="${href(`${t.lang}/`)}">${tm.backHome}</a>
<a class="text-link" href="${href(privacyPath(t))}">${tm.seePrivacy}</a>
</div>
</article>
</main>
${footer(t)}
</body>
</html>
`
}

export function rootPage({ locales, assets, csp }) {
  const es = locales.es
  const en = locales.en
  return `<!doctype html>
<html lang="en" class="no-js" data-theme="dark">
${head({
  title: 'Chilpa',
  description: `${en.meta.description} · ${es.meta.description}`,
  ogImageAlt: en.meta.ogImageAlt,
  assets,
  csp,
  extraScripts: [languageScript],
  jsonLd: [websiteData()],
})}
<body class="center-page">
<main class="chooser">
<p class="chooser-brand">${lockup()}</p>
<h1 class="visually-hidden">Chilpa</h1>
<ul class="chooser-links">
${html`${[es, en].map((t) => html`<li lang="${t.lang}"><a class="btn" href="${href(`${t.lang}/`)}" hreflang="${t.lang}">${t.name}</a><span>${t.hero.title} ${t.hero.titleLine2}</span></li>`)}`}
</ul>
</main>
</body>
</html>
`
}

export function notFoundPage({ locales, assets, csp }) {
  return `<!doctype html>
<html lang="en" class="no-js" data-theme="dark">
${head({ title: 'Chilpa · 404', description: locales.en.meta.description, assets, csp, robots: 'noindex' })}
<body class="center-page">
<main class="chooser">
<p class="chooser-brand"><a href="${href()}" aria-label="Chilpa">${lockup()}</a></p>
<h1>404</h1>
<ul class="chooser-links">
${html`${[locales.es, locales.en].map((t) => html`<li lang="${t.lang}"><a class="btn" href="${href(`${t.lang}/`)}" hreflang="${t.lang}">${t.name}</a><span>${t.notFound}</span></li>`)}`}
</ul>
</main>
</body>
</html>
`
}

// Every page in every language, with the pages that say the same thing in the
// others. The downloads pages change with each release, so they carry its
// date; the build stays the same for the same releases.
export function sitemap(locales, release) {
  const clusters = [
    { pages: Object.fromEntries(site.languages.map((code) => [code, absolute(`${code}/`)])), alternates: homeAlternates() },
    {
      pages: Object.fromEntries(site.languages.map((code) => [code, absolute(downloadsPath(locales[code]))])),
      alternates: downloadsAlternates(locales),
      lastmod: release?.date,
    },
    {
      pages: Object.fromEntries(site.languages.map((code) => [code, absolute(storyPath(locales[code]))])),
      alternates: storyAlternates(locales),
    },
    {
      pages: Object.fromEntries(site.languages.map((code) => [code, absolute(privacyPath(locales[code]))])),
      alternates: privacyAlternates(locales),
    },
    {
      pages: Object.fromEntries(site.languages.map((code) => [code, absolute(termsPath(locales[code]))])),
      alternates: termsAlternates(locales),
    },
  ]
  const urls = clusters
    .flatMap(({ pages, alternates, lastmod }) => {
      const links = Object.entries(alternates)
        .map(([code, url]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${url}"/>`)
        .join('\n')
      return Object.values(pages).map(
        (url) => `  <url>\n    <loc>${url}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}${links}\n  </url>`,
      )
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
}

// Every crawler may read everything, and finds the pages in the sitemap.
export function robotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`
}
