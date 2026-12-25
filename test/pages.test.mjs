import assert from 'node:assert/strict'
import { test } from 'node:test'
import en from '../src/i18n/en.mjs'
import es from '../src/i18n/es.mjs'
import { downloadsPage, homePage, privacyPage, robotsTxt, rootPage, sitemap, storyPage, termsPage, themeScript } from '../src/pages.mjs'
import { buildDownloads, formatSize } from '../src/releases.mjs'

const locales = { es, en }
const asset = (name, size = 50_000_000) => ({ name, url: `https://example.org/${name}`, size })
const releases = [
  {
    tag: 'v0.1.4',
    date: '2026-12-06',
    url: 'https://github.com/vicrodh/chilpa/releases/tag/v0.1.4',
    notes: '<p>Notes</p>',
    assets: [
      asset('Chilpa-0.1.4-x86_64.AppImage', 129_202_680),
      asset('Chilpa-0.1.4-aarch64.AppImage'),
      asset('Chilpa-0.1.4-windows-x86_64.msi', 53_555_200),
      asset('Chilpa-0.1.4-windows-x86_64.zip', 67_830_176),
      asset('Chilpa-0.1.4-macos-aarch64.dmg'),
      asset('Chilpa-0.1.4-macos-x86_64.dmg'),
      asset('Chilpa-0.1.4-macos-aarch64.zip'),
      asset('SHA256SUMS', 2167),
    ],
  },
  { tag: 'v0.1.3', date: '2026-11-20', url: 'https://example.org/v0.1.3', notes: '', assets: [] },
]
const downloads = buildDownloads(releases)
const image = (file, width) => ({
  file,
  width,
  height: Math.round(width / 1.6),
  variants: [{ file: file.replace('.webp', '-720w.webp'), width: 720 }],
})
const dualShot = { light: image('captures/library-refine-light.webp', 1440), dark: image('captures/library-refine-dark.webp', 1440) }
const singleShot = { light: image('captures/hero-split.webp', 1920), dark: image('captures/hero-split.webp', 1920) }
const captures = Object.fromEntries(
  [
    'hero-split',
    'main-window',
    'signal-path',
    'output-indicator',
    'hifi-wizard',
    'genres-metal',
    'library-refine',
    'compositions',
    'artist-page',
    'devices',
    'immersive-terrain',
    'layout-lyrics',
    'immersive',
    'dsp-eq',
    'plugins-manager',
    'plugin-chilpa-nest',
    'timeline-2022-2026',
    'settings-privacy',
  ].map((id) => [
    id,
    { shape: 'wide', byLanguage: { es: id === 'library-refine' ? dualShot : singleShot, en: id === 'library-refine' ? dualShot : singleShot } },
  ]),
)
const assets = { css: 'assets/site.css?v=1', js: 'assets/site.js?v=1', font: 'fonts/inter.woff2' }
const context = (lang) => ({ t: locales[lang], lang, locales, downloads, releases, captures, assets, csp: "default-src 'none'" })
const jsonLd = (page) => [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]))

test('Windows is offered with its installer first, its requirement, sizes and notice; Linux includes Gentoo overlay', () => {
  const windows = downloads.platforms.find((platform) => platform.id === 'windows')
  assert.deepEqual(windows.formats.map((format) => format.id), ['msi', 'zip'])
  assert.equal(windows.formats[0].recommended, true)
  assert.equal(windows.hero.url, 'https://example.org/Chilpa-0.1.4-windows-x86_64.msi')
  assert.equal(windows.requirement.en, 'Windows 10 or 11, 64-bit')
  assert.match(windows.notice.es, /SmartScreen/)
  assert.equal(downloads.release.checksums, 'https://example.org/SHA256SUMS')
  assert.deepEqual(downloads.platforms.map((platform) => platform.id), ['linux', 'windows', 'macos'])
  const linux = downloads.platforms.find((platform) => platform.id === 'linux')
  assert.ok(linux.stores.some((store) => store.id === 'gentoo' && /chilpa-overlay/.test(store.command)))
  // Both macOS architectures: the plain label and the full requirement.
  const macos = downloads.platforms.find((platform) => platform.id === 'macos')
  assert.equal(macos.label, 'macOS')
  assert.match(macos.requirement.es, /Intel/)
  assert.equal(formatSize(53_555_200, 'es'), '53.6 MB')
})

test('the downloads page lists every system, Gentoo overlay, checksums and history, and links its translation', () => {
  for (const lang of ['es', 'en']) {
    const page = downloadsPage(context(lang))
    const own = lang === 'es' ? 'https://chilpa.app/es/descargas/' : 'https://chilpa.app/en/downloads/'
    assert.match(page, new RegExp(`<link rel="canonical" href="${own}">`))
    assert.match(page, /hreflang="es" href="https:\/\/chilpa.app\/es\/descargas\/"/)
    assert.match(page, /hreflang="en" href="https:\/\/chilpa.app\/en\/downloads\/"/)
    assert.match(page, /hreflang="x-default" href="https:\/\/chilpa.app\/en\/downloads\/"/)
    for (const id of ['linux', 'windows', 'macos']) assert.match(page, new RegExp(`id="download-${id}"`))
    assert.match(page, /Chilpa-0.1.4-windows-x86_64.zip/)
    assert.match(page, /chilpa-overlay\.git/)
    assert.match(page, /53.6 MB/)
    assert.match(page, /href="https:\/\/example.org\/SHA256SUMS"/)
    assert.match(page, /data-changes/)
    assert.match(page, /aria-current="page"/)
    assert.doesNotMatch(page, /\sstyle="/, 'CSP style-src self forbids inline styles')
    const [software] = jsonLd(page)
    assert.equal(software['@type'], 'SoftwareApplication')
    assert.equal(software.softwareVersion, '0.1.4')
    assert.equal(software.downloadUrl, own)
    assert.equal(software.aggregateRating, undefined)
  }
})

test('the home page keeps a split card per system, Linux drawer, terminal+quarantine, lightbox and zero inline styles', () => {
  for (const lang of ['es', 'en']) {
    const page = homePage(context(lang))
    for (const id of ['linux', 'windows', 'macos']) assert.match(page, new RegExp(`class="platform-card dl-card" id="download-${id}"`))
    assert.match(page, /id="linux-drawer"/)
    assert.match(page, /id="flyout-windows"/)
    assert.match(page, /id="flyout-macos"/)
    assert.match(page, /id="terminal-install"/)
    assert.match(page, /xattr -dr com\.apple\.quarantine/)
    assert.match(page, /xattr -d com\.apple\.quarantine ~\/Downloads\/Chilpa-\*\.dmg/)
    assert.match(page, /<ol class="terminal-steps">/)
    assert.match(page, /id="shot-lightbox"/)
    assert.match(page, /https:\/\/github\.com\/sponsors\/vicrodh/)
    assert.match(page, /https:\/\/ko-fi\.com\/vicrodh/)
    assert.doesNotMatch(page, /data-changes/)
    assert.doesNotMatch(page, /\sstyle="/, 'CSP style-src self forbids inline styles')
    assert.deepEqual(jsonLd(page).map((data) => data['@type']), ['WebSite', 'SoftwareApplication'])
  }
  const esPage = homePage(context('es'))
  assert.match(esPage, /href="\/es\/descargas\/"/)
  assert.match(esPage, /href="\/es\/historia\/"/)
  assert.match(esPage, /<h1 id="hero-title">Tu música, bit\u2011perfect\.<br>Biblioteca local y tus propios servidores\.<\/h1>/)
})

test('the story page renders in both languages with timeline poster, accessible text, AI disclosure and no inline styles', () => {
  for (const lang of ['es', 'en']) {
    const page = storyPage(context(lang))
    const own = lang === 'es' ? 'https://chilpa.app/es/historia/' : 'https://chilpa.app/en/story/'
    assert.match(page, new RegExp(`<link rel="canonical" href="${own}">`))
    assert.match(page, /hreflang="es" href="https:\/\/chilpa.app\/es\/historia\/"/)
    assert.match(page, /hreflang="en" href="https:\/\/chilpa.app\/en\/story\/"/)
    assert.match(page, /id="ai"/)
    assert.match(page, /id="shot-lightbox"/)
    assert.match(page, /class="timeline-details"/)
    assert.doesNotMatch(page, /<\/(?:p|li)>,/, 'no stray array join commas in story HTML')
    assert.doesNotMatch(page, /\sstyle="/, 'CSP style-src self forbids inline styles')
  }
})

test('privacy and terms pages render in both languages with analytics disclosure, MIT notice and zero inline styles', () => {
  for (const lang of ['es', 'en']) {
    const privacy = privacyPage(context(lang))
    const ownPrivacy = lang === 'es' ? 'https://chilpa.app/es/privacidad/' : 'https://chilpa.app/en/privacy/'
    assert.match(privacy, new RegExp(`<link rel="canonical" href="${ownPrivacy}">`))
    assert.match(privacy, /Umami Cloud/)
    assert.match(privacy, /GoatCounter/)
    assert.match(privacy, /api\.chilpa\.app/)
    assert.match(privacy, /lyrics\.chilpa\.app/)
    assert.doesNotMatch(privacy, /<\/(?:p|li|tr|th)>,/)
    assert.doesNotMatch(privacy, /\sstyle="/)

    const terms = termsPage(context(lang))
    const ownTerms = lang === 'es' ? 'https://chilpa.app/es/terminos/' : 'https://chilpa.app/en/terms/'
    assert.match(terms, new RegExp(`<link rel="canonical" href="${ownTerms}">`))
    assert.match(terms, /MIT License/)
    assert.match(terms, /github\.com\/vicrodh\/chilpa\/blob\/main\/LICENSE/)
    assert.doesNotMatch(terms, /<\/(?:p|h2)>,/)
    assert.doesNotMatch(terms, /\sstyle="/)
  }
})

test('hero capture has high priority and srcset; dual-theme showcase captures keep hidden theme lazy', () => {
  const page = homePage(context('en'))
  const hero = page.slice(page.indexOf('class="hero-frame hero-capture"'))
  const heroImg = hero.match(/<img class="capture"[^>]*>/)[0]
  assert.match(heroImg, /fetchpriority="high"/)
  assert.match(heroImg, /srcset="\/captures\/hero-split-720w\.webp\?v=\w+ 720w, \/captures\/hero-split\.webp\?v=\w+ 1920w"/)
  assert.match(heroImg, /sizes="/)
  const refine = page.slice(page.indexOf('id="panel-refine"'))
  const light = refine.match(/<img class="capture theme-light"[^>]*>/)[0]
  const dark = refine.match(/<img class="capture theme-dark"[^>]*>/)[0]
  assert.match(light, /loading="lazy"/)
  assert.doesNotMatch(light, /fetchpriority/)
  assert.match(dark, /loading="lazy"/)
})

test('structured data cannot close its script element', () => {
  const page = homePage({ ...context('en'), t: { ...en, meta: { ...en.meta, description: '</script><b>' } } })
  assert.doesNotMatch(page, /<\/script><b>/)
  assert.equal(jsonLd(page)[1].description, '</script><b>')
})

test('the sitemap lists all ten pages with their translations, and robots.txt points to it', () => {
  const xml = sitemap(locales, downloads.release)
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  assert.deepEqual(locs, [
    'https://chilpa.app/es/',
    'https://chilpa.app/en/',
    'https://chilpa.app/es/descargas/',
    'https://chilpa.app/en/downloads/',
    'https://chilpa.app/es/historia/',
    'https://chilpa.app/en/story/',
    'https://chilpa.app/es/privacidad/',
    'https://chilpa.app/en/privacy/',
    'https://chilpa.app/es/terminos/',
    'https://chilpa.app/en/terms/',
  ])
  assert.equal((xml.match(/<lastmod>2026-12-06<\/lastmod>/g) ?? []).length, 2)
  assert.equal(robotsTxt(), 'User-agent: *\nAllow: /\n\nSitemap: https://chilpa.app/sitemap.xml\n')
  const root = rootPage({ locales, assets, csp: '' })
  assert.match(root, /hreflang="x-default" href="https:\/\/chilpa.app\/"/)
})

test('the head script marks the visitor system it can tell', () => {
  const run = (agent, platform, touch = 0) => {
    const attributes = {}
    const documentElement = { classList: { replace() {} }, setAttribute: (key, value) => (attributes[key] = value) }
    new Function('document', 'navigator', 'localStorage', themeScript)(
      { documentElement },
      { userAgent: agent, platform, maxTouchPoints: touch },
      { getItem: () => null },
    )
    return attributes['data-os'] ?? null
  }
  assert.equal(run('Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'Win32'), 'windows')
  assert.equal(run('Mozilla/5.0 (X11; Linux x86_64)', 'Linux x86_64'), 'linux')
  assert.equal(run('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel'), 'macos')
  assert.equal(run('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 5), null)
  assert.equal(run('Mozilla/5.0 (Linux; Android 14)', 'Linux armv8l'), null)
})
